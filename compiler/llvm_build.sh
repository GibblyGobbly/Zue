#!/bin/sh
# SPDX-License-Identifier: GPL-3.0-or-later
# Copyright (c) 2026 GibblyGobbly
# Turns LLVM IR into a native program with LLVM's own tools, without a C compiler: opt optimizes
# each .ll file, llc makes an object file of it, and ld.lld links the objects with the C library.
#
# Usage: compiler/llvm_build.sh [-O1|-O2] [-c] [--one-module] -o OUT INPUT...
#   INPUT is a .ll file (compiled first) or a .o file (linked as it is).
#   -c makes one object file from one .ll file and stops.
#   --one-module joins all the .ll files into one module with llvm-link before optimizing, so that
#   functions of one file can be inlined into another (zue build --release).
#        compiler/llvm_build.sh --which TOOL
#   prints the command used for TOOL (opt, llc, ld.lld, llvm-link or another LLVM tool such as
#   llvm-dwarfdump), so that other scripts use the same LLVM version.
# LLVM=N picks the LLVM version. Without it, LLVM 22 is used when it is installed, and otherwise the
# plain opt on PATH when that is version 22 or newer. A tool of version N is found as:
#   opt-N on PATH                                 Debian, Ubuntu, openSUSE
#   /usr/lib/llvm-N/bin/opt                       Debian and Ubuntu (apt.llvm.org)
#   /usr/lib/llvm<N>/bin/opt                       Arch, CachyOS, Manjaro (llvm22, lld22)
#   /usr/lib64/llvm<N>/bin/opt                     Fedora, RHEL (llvm22 compat packages)
#   /usr/lib/llvm/N/bin/opt                       Gentoo
#   the plain opt on PATH when it is version N    any distribution's main LLVM
# OPT, LLC, LLD and LLVM_LINK name the tools directly.
LLVM_DEFAULT=22

# The command for tool $1 of version $2, or nothing when it is not installed.
find_tool() {
    if command -v "$1-$2" > /dev/null 2>&1; then
        echo "$1-$2"
        return
    fi
    for dir in "/usr/lib/llvm-$2/bin" "/usr/lib/llvm$2/bin" "/usr/lib64/llvm$2/bin" "/usr/lib/llvm/$2/bin"; do
        if [ -x "$dir/$1" ]; then
            echo "$dir/$1"
            return
        fi
    done
    if command -v "$1" > /dev/null 2>&1 && "$1" --version 2>/dev/null | grep -Eq "(version|LLD) $2\."; then
        echo "$1"
    fi
}

if [ -z "$LLVM" ]; then
    LLVM=$LLVM_DEFAULT
    if [ -z "$(find_tool opt "$LLVM")" ] || [ -z "$(find_tool ld.lld "$LLVM")" ]; then
        plain=$(opt --version 2>/dev/null | sed -n 's/.*LLVM version \([0-9][0-9]*\)\..*/\1/p' | head -n 1)
        if [ -n "$plain" ] && [ "$plain" -gt "$LLVM_DEFAULT" ]; then
            LLVM=$plain
        fi
    fi
fi

# The command for tool $1 of version $LLVM. A missing tool keeps the name opt-N, so that the error
# below names the version it looked for.
pick() {
    found=$(find_tool "$1" "$LLVM")
    if [ -n "$found" ]; then
        echo "$found"
    else
        echo "$1-$LLVM"
    fi
}

# How to install LLVM $LLVM on this system, for the error messages.
install_hint() {
    if command -v apt-get > /dev/null 2>&1; then
        echo "sudo apt install llvm-$LLVM lld-$LLVM (from apt.llvm.org if the release does not have it; sh install.sh does this)"
    elif command -v pacman > /dev/null 2>&1; then
        echo "sudo pacman -S llvm$LLVM lld$LLVM, or llvm lld when $LLVM is the current version"
    elif command -v dnf > /dev/null 2>&1; then
        echo "sudo dnf install llvm lld (version $LLVM or newer), or llvm$LLVM lld$LLVM"
    elif command -v zypper > /dev/null 2>&1; then
        echo "sudo zypper install llvm$LLVM lld$LLVM"
    else
        echo "install LLVM $LLVM (opt, llc, ld.lld) from your distribution or from https://releases.llvm.org"
    fi
}

OPT=${OPT:-$(pick opt)}
LLC=${LLC:-$(pick llc)}
LLD=${LLD:-$(pick ld.lld)}
LLVM_LINK=${LLVM_LINK:-$(pick llvm-link)}
TRIPLE=x86_64-pc-linux-gnu

if [ "$1" = "--which" ]; then
    case "$2" in
        opt) echo "$OPT" ;;
        llc) echo "$LLC" ;;
        ld.lld) echo "$LLD" ;;
        llvm-link) echo "$LLVM_LINK" ;;
        *) pick "$2" ;;
    esac
    exit 0
fi

level=-O1
only_object=0
one_module=0
out=
while [ $# -gt 0 ]; do
    case "$1" in
        -O0|-O1|-O2|-O3) level=$1 ;;
        -c) only_object=1 ;;
        --one-module) one_module=1 ;;
        -o) out=$2; shift ;;
        *) break ;;
    esac
    shift
done
if [ -z "$out" ] || [ $# -eq 0 ]; then
    echo "usage: compiler/llvm_build.sh [-O1|-O2] [-c] [--one-module] -o OUT INPUT..." >&2
    exit 2
fi
for tool in "$OPT" "$LLC" "$LLD"; do
    if ! command -v "$tool" > /dev/null 2>&1; then
        echo "[ERROR] $tool is not installed. Zue needs LLVM $LLVM: $(install_hint). Or set LLVM to the installed version (make LLVM=N), or name the tools with OPT, LLC and LLD" >&2
        exit 1
    fi
done

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

# Compiles one .ll file to the object file $2.
# The IR names no target, and without one LLVM takes the C library to be missing: every memcpy and memset
# then becomes a loop over single bytes (a list literal of four items took 47 ns, with the target 20 ns).
compile() {
    "$OPT" -mtriple="$TRIPLE" "$level" "$1" -o "$TMP/opt.bc" || exit 1
    "$LLC" -mtriple="$TRIPLE" "$level" -filetype=obj -relocation-model=pic "$TMP/opt.bc" -o "$2" || exit 1
}

if [ "$one_module" = 1 ]; then
    if ! command -v "$LLVM_LINK" > /dev/null 2>&1; then
        echo "[ERROR] $LLVM_LINK is not installed. Zue needs LLVM $LLVM: $(install_hint)" >&2
        exit 1
    fi
    "$LLVM_LINK" "$@" -o "$TMP/joined.bc" || exit 1
    compile "$TMP/joined.bc" "$TMP/joined.o"
    set -- "$TMP/joined.o"
fi

if [ "$only_object" = 1 ]; then
    compile "$1" "$out"
    exit 0
fi

# Each input becomes an object file, kept in the argument list in its place.
n=$#
i=0
while [ $i -lt $n ]; do
    i=$((i + 1))
    f=$1
    shift
    case "$f" in
        *.o) set -- "$@" "$f" ;;
        *) compile "$f" "$TMP/$i.o"; set -- "$@" "$TMP/$i.o" ;;
    esac
done

# The dynamic loader and the C library are asked from the system: ldd of a program names the loader
# on the one line that starts with a full path ("/lib64/ld-linux-x86-64.so.2 (0x...)" on Debian and Fedora,
# "/lib64/ld-linux-x86-64.so.2 => /usr/lib64/ld-linux-x86-64.so.2 (0x...)" on Arch) and libc.so.6 on the
# line "libc.so.6 => PATH". The first field is the loader path a program records, so it is used as it is.
loader=
libc=
for prog in /bin/sh /usr/bin/env /bin/ls; do
    deps=$(ldd "$prog" 2>/dev/null) || continue
    loader=$(printf '%s\n' "$deps" | awk '$1 ~ /^\// { print $1; exit }')
    libc=$(printf '%s\n' "$deps" | awk '$1 == "libc.so.6" && $2 == "=>" { print $3; exit }')
    if [ -n "$loader" ] && [ -n "$libc" ]; then
        break
    fi
done
if [ -z "$loader" ] || [ -z "$libc" ]; then
    echo "[ERROR] cannot find the dynamic loader and the C library from ldd. Zue links against glibc on Linux x86-64 (musl is not supported)" >&2
    exit 1
fi
libdir=$(dirname "$libc")

# The start files Scrt1.o, crti.o and crtn.o come with the C library's development files. They sit next to
# libc.so.6 on most systems, or in the /usr folder of it when /lib is not a link to /usr/lib.
crtdir=
realdir=$(dirname "$(readlink -f "$libc")")
for dir in "$libdir" "$realdir" "/usr$libdir" /usr/lib/x86_64-linux-gnu /usr/lib64 /usr/lib; do
    if [ -f "$dir/Scrt1.o" ] && [ -f "$dir/crti.o" ] && [ -f "$dir/crtn.o" ]; then
        crtdir=$dir
        break
    fi
done
if [ -z "$crtdir" ]; then
    if command -v apt-get > /dev/null 2>&1; then
        dev="sudo apt install libc6-dev"
    elif command -v dnf > /dev/null 2>&1; then
        dev="sudo dnf install glibc-devel"
    elif command -v zypper > /dev/null 2>&1; then
        dev="sudo zypper install glibc-devel"
    elif command -v pacman > /dev/null 2>&1; then
        dev="sudo pacman -S glibc"
    else
        dev="install the glibc development package"
    fi
    echo "[ERROR] Scrt1.o, crti.o and crtn.o are missing (looked next to $libc): install the C library development files ($dev)" >&2
    exit 1
fi

"$LLD" --hash-style=gnu --build-id --eh-frame-hdr -pie -dynamic-linker "$loader" -o "$out" \
    "$crtdir/Scrt1.o" "$crtdir/crti.o" "$@" -L"$crtdir" -L"$libdir" -lm -lpthread -ldl -lc "$crtdir/crtn.o" || exit 1
