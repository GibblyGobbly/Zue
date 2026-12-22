<p align="center">
  <img src="assets/zue-logo.svg" alt="" width="96">
</p>

<h1 align="center">Zue</h1>

<p align="center">
  Simple. Fast. Fun. A language that reads like JavaScript and runs as native code.
</p>

<p align="center">
  <a href="https://gibblygobbly.github.io/Zue/">Website</a> ·
  <a href="https://gibblygobbly.github.io/Zue/learn/hello-world/">Tutorial</a> ·
  <a href="https://gibblygobbly.github.io/Zue/reference/">Reference</a>
</p>

---

Zue is a compiled, self-hosted programming language with JavaScript-like syntax. The compiler is
written in Zue; it generates LLVM IR, and LLVM's own tools (`opt`, `llc`, `ld.lld`) turn that into native machine code. A finished program is an
ordinary executable.

- Statically checked: every type is known when the program is built, whether you write it
  (`func area(w: int, h: int)`) or leave it out (`func add(a, b)`). No implicit conversions: convert with `as` (`line as int`),
  ints and floats never mix, integer overflow is an error, and conditions must be booleans.
- Closures, modules, `data` / `template` / `bloc` / `box` types, and `unsafe` blocks for manual
  memory with safety rules.
- How it works inside is described in [docs/architecture.md](docs/architecture.md).

## What you need

| Tool | Why | Version |
|---|---|---|
| Linux on x86-64 | the only platform tested | any recent distribution |
| LLVM: `opt`, `llc`, `ld.lld`, `llvm-link` | optimize the IR, turn it into machine code and link it | 22 (or newer; another version with `LLVM=N`) |
| `make` | runs the build | any |
| C library development files (`libc6-dev` on Debian) | the C and math libraries linked into every program | glibc |
| `git` | to download the source | any |

```bash
# Debian / Ubuntu / Mint (LLVM 22 from apt.llvm.org if the release does not have it)
sudo apt install llvm-22 lld-22 make libc6-dev git

# Fedora
sudo dnf install llvm lld make glibc-devel git

# Arch / CachyOS / Manjaro (llvm22 sits next to the current llvm in /usr/lib/llvm22)
sudo pacman -S llvm22 lld22 make git

# openSUSE
sudo zypper install llvm22 lld22 make glibc-devel git
```

`sh install.sh` in the source folder does all of this on Debian, Ubuntu, Mint, Fedora, Arch and
openSUSE (and their derivatives), then builds and tests; `sh install.sh --no-test` skips the tests.

The build finds LLVM 22 whichever way the distribution installs it: `opt-22` on PATH,
`/usr/lib/llvm-22/bin` (Debian), `/usr/lib/llvm22/bin` (Arch), `/usr/lib64/llvm22/bin` (Fedora),
`/usr/lib/llvm/22/bin` (Gentoo), or a plain `opt` that is version 22. Without LLVM 22 it uses the
plain `opt` when that is newer. `make LLVM=N` picks a version, and `OPT`, `LLC` and `LLD` name the
tools directly. No C compiler is needed. Optional extra: `valgrind`.

## Get Zue and build it

```bash
git clone https://github.com/GibblyGobbly/Zue.git zue
cd zue
make              # builds bin/zue
make test         # compiles and runs every test; the last lines say "passed N, failed 0"
```

`make` builds the compiler from the two seed files in `bootstrap/` (LLVM IR of the compiler and
the runtime), then rebuilds it once more and checks that the result is identical. To use `zue` from
anywhere, put `bin` on your path:

```bash
export PATH="$PWD/bin:$PATH"
```

## Hello, World

Save this as `hello.zu`:

```javascript
print("Hello, World!")
```

```bash
zue run hello.zu                  # build and run in one step
zue build hello.zu -o hello       # or build a program and run it yourself
./hello
```

| Command | Effect |
|---|---|
| `zue build prog.zu -o prog` | Compile to a native executable |
| `zue build prog.zu -S` | Write the LLVM IR to `C/prog.ll` and stop |
| `zue run prog.zu [args...]` | Build into `C/run/` and run; the exit status is the program's |
| `zue emit prog.zu [-o out.ll]` | Write the LLVM IR only |

Generated files go in a `C/` folder next to where you run `zue`.

## The language in ten minutes

Statements run from the top of the file, one after another. There are no semicolons.

### Variables and strings

`let` makes a variable, `const` a binding you mean to keep. Anything inside `{ }` in a
double-quoted string is calculated and put in. Write `\{` for a literal brace.

```javascript
let hp = 42
const NAME = "Astra"
hp += 8
print("{NAME} has {hp} HP, double is {hp * 2}")
```

### Numbers

Whole numbers are 64-bit. A result that does not fit is an error, never a silent wrap.
`/` between two whole numbers drops the fraction.

```javascript
print(7 / 2)        # 3
print(7.0 / 2)      # 3.5
print(7 % 3)        # 1
print(2 + 3 * 4)    # 14
```

### Decisions and loops

A condition must be `true` or `false`. `if (n)` is an error; write `if (n != 0)`.

```javascript
let n = 7
if (n % 2 == 0) {
    print("even")
} else {
    print("odd")
}

for (let i = 0; i < 3; i++) {
    print("i = {i}")
}

let items = ["a", "b", "c"]
for (let item in items) {
    print(item)
}

let k = 0
while (k < 3) {
    k++
}
print(k)
```

### Functions

Parameters can have default values. Their types are optional. A function can be given to
another function.

```javascript
func greet(name: string, greeting: string = "Hello") {
    return "{greeting}, {name}!"
}

print(greet("Astra"))
print(greet("Astra", "Hi"))

func twice(f: function, x: int) {
    return f(f(x))
}
print(twice(func(n: int) { return n * 3 }, 2))   # 18
```

A function remembers the variables around it (a closure):

```javascript
func make_counter() {
    let count = 0
    return func() {
        count += 1
        return count
    }
}

let next = make_counter()
print(next())   # 1
print(next())   # 2
```

### Lists and maps

```javascript
let nums = [5, 3, 8]
append(nums, 1)
print(nums[0])          # 5
print(nums[-1])         # 1, negative indexes count from the end
print(len(nums))        # 4
sort(nums)
print(nums)             # [1, 3, 5, 8]
print(map(nums, func(n: int) { return n * 10 }))
print(filter(nums, func(n: int) { return n > 3 }))
print(reduce(nums, func(sum: int, n: int) { return sum + n }, 0))

let player = {"name": "Astra", "hp": 100}
print(player.name)
map_set(player, "hp", 125)
print(map_keys(player))
```

### Your own types

`data` groups named values.

```javascript
data Point { x, y }

let p = Point(3, 4)
print("({p.x}, {p.y})")
```

### Files and modules

Split a program over files and share names with `export`:

```javascript
# utils.zu
export func shout(text: string) {
    return to_upper(text) + "!"
}
```

```javascript
# main.zu
use { shout } from "utils.zu"
print(shout("hello"))
```

The full language is in [docs/syntax.md](docs/syntax.md), [docs/modules.md](docs/modules.md)
and [docs/data-types.md](docs/data-types.md).

## Math

```javascript
print(abs(-5))             # 5
print(min(2, 7))           # 2
print(max(2, 7))           # 7
print(pow(2, 10))          # 1024
print(sqrt(16))            # 4
print(floor(3.7))          # 3
print(round(2.5))          # 3
print(clamp(15, 0, 10))    # 10
print(sin(0))              # 0
print(rand(1, 6))          # a random whole number from 1 to 6, both included
```

## Strings

Strings are bytes with a length. Indexing gives a one-character value.

```javascript
let s = "Hello, Zue"
print(len(s))                       # 10
print(to_upper(s))                  # HELLO, ZUE
print(substring(s, 7, 3))           # Zue
print(index_of(s, "Zue"))           # 7
print(replace(s, "Zue", "World"))   # Hello, World
print(split("a,b,c", ","))          # [a, b, c]
print(join(["x", "y", "z"], "-"))   # x-y-z
print(trim("   padded  "))          # padded
print(pad_left("7", 3, "0"))        # 007
print(starts_with(s, "Hello"))      # true
print(s[0])                         # H
print(int("42") + 1)                # 43
print(to_string(3.5) + "!")         # 3.5!
```

All builtin functions are listed in [docs/builtins.md](docs/builtins.md).

## Small programs

The [examples](examples) folder has these ready to run with `zue run examples/<name>.zu`.

### Quicksort

```javascript
func quicksort(items: list) {
    if (len(items) <= 1) {
        return items
    }
    let pivot = items[0]
    let smaller = []
    let larger = []
    for (let i = 1; i < len(items); i++) {
        if (items[i] < pivot) {
            append(smaller, items[i])
        } else {
            append(larger, items[i])
        }
    }
    let result = quicksort(smaller)
    append(result, pivot)
    for (let x in quicksort(larger)) {
        append(result, x)
    }
    return result
}

let numbers = [34, 7, 23, 32, 5, 62, 32, 7, 1]
print("before: {numbers}")
print("after:  {quicksort(numbers)}")
```

```
before: [34, 7, 23, 32, 5, 62, 32, 7, 1]
after:  [1, 5, 7, 7, 23, 32, 32, 34, 62]
```

### More

| File | What it shows |
|---|---|
| [hello.zu](examples/hello.zu) | the smallest program |
| [fizzbuzz.zu](examples/fizzbuzz.zu) | loops and conditions |
| [primes.zu](examples/primes.zu) | a sieve over a list of booleans |
| [wordcount.zu](examples/wordcount.zu) | maps and `split` |
| [quicksort.zu](examples/quicksort.zu) | recursion and lists |

## Documentation

Everything is in [docs](docs/README.md): the language pages, the builtin functions, how the
compiler and the runtime work, the garbage collector, `unsafe` memory, and how to run and add
tests. [development](docs/development.md) lists the techniques and tools used to build and check the
front end, with results and credit.

## How Zue got here

Zue began as a tree-walking interpreter written in C: it read the program and acted on it
directly. That was simple but slow. Next came a bytecode virtual machine, which turned the
program into compact instructions first and ran them on a small machine; it was much faster,
and it came with its own garbage collector. The last step was to stop running programs at all:
Zue now compiles them to native code through LLVM, and the compiler and the runtime were
rewritten in Zue itself. Each step kept the same language and the same error messages; only
the way programs run changed.

## License

Zue is free software under the GNU General Public License, version 3 or (at your option) any
later version. The full text is in [LICENSE](LICENSE). Copyright (c) 2026 GibblyGobbly. Source files
start with an `SPDX-License-Identifier: GPL-3.0-or-later` line.

Compiled programs link the Zue runtime, which is part of this project.
