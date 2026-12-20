#!/bin/sh
# SPDX-License-Identifier: GPL-3.0-or-later
# Copyright (c) 2026 GibblyGobbly
#
# install.sh: sets up a machine to build and test Zue. Installs LLVM 22 (opt, llc, ld.lld), the C library's
# development files and the tools the scripts use, then builds bin/zue and runs the tests.
# Works with apt (Debian, Ubuntu, Mint, Pop!_OS; LLVM 22 from apt.llvm.org), pacman (Arch, CachyOS,
# Manjaro), dnf (Fedora, RHEL) and zypper (openSUSE). Run it from the repository:
#   sh install.sh              install, build, test
#   sh install.sh --no-test    install and build only
# The optional tools (clang for tools/gc_race_check.sh, gdb, valgrind for bench/instruction_count.sh) are
# installed too; a failure there does not stop the script.
set -e
cd "$(dirname "$0")"
RUN_TESTS=1
[ "$1" = "--no-test" ] && RUN_TESTS=0

SUDO=""
[ "$(id -u)" -ne 0 ] && SUDO=sudo

if command -v apt-get > /dev/null; then
    # apt.llvm.org names its repositories after Debian and Ubuntu releases. Mint and Pop!_OS give the Ubuntu
    # release they are built on in UBUNTU_CODENAME.
    . /etc/os-release
    CODENAME=${UBUNTU_CODENAME:-$VERSION_CODENAME}
    if [ -z "$CODENAME" ]; then
        echo "[ERROR] cannot tell the release from /etc/os-release"
        exit 1
    fi
    echo "== apt, release $CODENAME"
    $SUDO apt-get update
    $SUDO apt-get install -y wget ca-certificates make python3 git libc6-dev
    if ! command -v opt-22 > /dev/null || ! command -v ld.lld-22 > /dev/null; then
        echo "== LLVM 22 from apt.llvm.org"
        wget -qO- https://apt.llvm.org/llvm-snapshot.gpg.key | $SUDO tee /etc/apt/trusted.gpg.d/apt.llvm.org.asc > /dev/null
        echo "deb http://apt.llvm.org/$CODENAME/ llvm-toolchain-$CODENAME-22 main" | $SUDO tee /etc/apt/sources.list.d/llvm-22.list > /dev/null
        $SUDO apt-get update
        $SUDO apt-get install -y llvm-22 lld-22
    fi
    $SUDO apt-get install -y clang-22 gdb valgrind || echo "[WARN] an optional tool did not install; the build does not need it"
    if ! command -v clang > /dev/null && command -v clang-22 > /dev/null; then
        echo "[NOTE] tools/gc_race_check.sh calls clang: link it with  sudo ln -s \$(command -v clang-22) /usr/local/bin/clang"
    fi
elif command -v pacman > /dev/null; then
    echo "== pacman"
    # llvm22 and lld22 install next to the current llvm, in /usr/lib/llvm22; glibc carries its development files.
    $SUDO pacman -S --needed --noconfirm make python git glibc diffutils gawk findutils
    $SUDO pacman -S --needed --noconfirm llvm22 lld22 || $SUDO pacman -S --needed --noconfirm llvm lld
    $SUDO pacman -S --needed --noconfirm clang gdb valgrind || echo "[WARN] an optional tool did not install; the build does not need it"
elif command -v dnf > /dev/null; then
    echo "== dnf"
    $SUDO dnf install -y make python3 git glibc-devel diffutils gawk findutils
    # The main llvm is used when it is 22 or newer; llvm22 is the compat package where the release has one.
    $SUDO dnf install -y llvm22 lld22 || $SUDO dnf install -y llvm lld
    $SUDO dnf install -y clang gdb valgrind || echo "[WARN] an optional tool did not install; the build does not need it"
elif command -v zypper > /dev/null; then
    echo "== zypper"
    # Any awk will do; the container images ship busybox-gawk, which conflicts with gawk.
    AWK_PKG=gawk
    if command -v awk > /dev/null; then AWK_PKG=; fi
    $SUDO zypper --non-interactive install make python3 git glibc-devel diffutils $AWK_PKG findutils
    $SUDO zypper --non-interactive install llvm22 lld22 || $SUDO zypper --non-interactive install llvm lld
    $SUDO zypper --non-interactive install clang gdb valgrind || echo "[WARN] an optional tool did not install; the build does not need it"
else
    echo "[ERROR] no apt-get, pacman, dnf or zypper. Install LLVM 22 (opt, llc, ld.lld), make, python3, git and the glibc development files, then run make"
    exit 1
fi

echo "== build"
make
if [ $RUN_TESTS -eq 1 ]; then
    echo "== test"
    make test
fi
echo "[OK] bin/zue is built. Try: bin/zue run examples/hello.zu"
