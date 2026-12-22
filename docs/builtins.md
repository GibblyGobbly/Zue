# Builtin Functions

Every builtin is a runtime function; the names are listed in `compiler/shared.zu`. Blue threads have their own section below.

## Core
Builtins are always available and need no import. The compiler knows their names (the
`BUILTINS` list in `compiler/shared.zu`), and each one is implemented as a function named
`lb_<name>` in `compiler/runtime/`. Strings, math and files have their own pages:
[string](builtins.md#strings), [math](builtins.md#math), [file](builtins.md#files).

A call with the wrong number of arguments is an `Argument Error` such as
`min() expects 2 arguments, but got 1`.

Arguments can be named with the names shown on this page: `range(0, 10, step: 2)`,
`split(s, sep: ",")`, `to_string(x, digits: 3)`. A builtin's arguments fill its parameters in order, so
a named one cannot skip one before it (`index_of(s, start: 2)` is an error: give `sub`). Builtins that
take different lists of arguments (`min`, `max`, `rand`, `trand`, `slice`, `contains`), any number of
them (`print`, `spawn`) or work inside `unsafe` take no named arguments. See
[syntax](syntax.md#named-arguments). An argument of the wrong type is a `Type Error` such
as `sqrt() argument 1 must be a number, got string`.

### Values and types

| Function | Returns |
|---|---|
| `print(a, ...)` | Prints each argument on its own line; returns `null`. When the first argument is a string with `{}` placeholders, `print(text, x, y)` fills each `{}` with the next value and prints one line: `print("{} and {}", 1, "b")` prints `1 and b`. There must be one value for each `{}` |
| `input(prompt)` | One line read from standard input, without the newline, as a string; `""` at end of input. The prompt is optional (`input()`), and `input` is a keyword like `print` |
| `type(v)` | Type name: `"int"`, `"float"`, `"char"`, `"string"`, `"boolean"`, `"null"`, `"list"`, `"map"`, `"function"`, `"native_function"`, `"file"`, `"bloc"`, `"box"`, `"template"`, `"pointer"`, `"thread"`, `"channel"`. A dense list reports `"list"` and a `data` value reports `"map"` |
| `shape(v)` | Constructor name of a `data` / `bloc` / `template` value, for example `"Vec2"`; `null` for other values |
| `int(v)`, `v as int` | The same value as an int: a whole float (`4.0` gives `4`; `2.5` is an error, round it with `round`, `floor`, `ceil` or `trunc`) or text that is a base-10 integer (`"42"`). A char or a bool is an error. Also the only allowed pointer cast |
| `float(v)`, `v as float` | The same value as a float: an int (one above 2^53 with no exact float is an error) or text that is a number such as `"3.5"` or `"1e3"`. A char or a bool is an error |
| `string(v)`, `v as string` | The text of any value, as `print` shows it |
| `code(c)` | The code of a character, 0 to 255: `code('A')` is `65` |
| `char(n)` | The character with code `n`, 0 to 255: `char(66)` is `'B'` |
| `to_string(v)` | `string(v)`, with `to_string(x, digits)` for floats (see [string](builtins.md#strings)). The older `to_int` and `to_float` were removed: write `s as int` and `s as float` |
| `debug(v)` | Prints `value = <v>` and returns `v` unchanged, so it can wrap an expression |
| `assert(cond)` | Stops the program with `Assertion failed` when `cond` is false. `cond` must be a `bool` (`assert(f != null)`, not `assert(f)`) |
| `len(v)` | Length of a string, list, dense list, map or box; anything else is a `Type Error` |
| `clock()` | Monotonic time in seconds, as a float. The zero point is arbitrary: subtract two readings |
| `args()` | The command-line arguments after the program name, as a list of strings |
| `exit(code)` | Flushes standard output and ends the program with that status (default 0). The status must be from 0 to 255 (`Argument Error` otherwise). If standard output cannot be written (a full disk, a closed pipe), the status is 1 and the reason goes to standard error |
| `system(cmd)` | Runs `cmd` with the shell and returns its exit status as an int. A NUL byte in `cmd` is an `Argument Error`, and a shell that cannot be started is a `Runtime Error` (`system() failed: ...`) |

Floats print exactly: the shortest text that reads back as the same number (`print(0.1 + 0.2)` prints `0.30000000000000004`), always with a point or an exponent (`print(1.0)` prints `1.0`).

### Lists

| Function | Effect |
|---|---|
| `append(list, v)` / `list_append(list, v)` | Add to the end; returns the same list, so `print(append(x, 1))` shows it |
| `remove(list, i)` | Remove and return the element at `i` (negative counts from the end); an index out of range is an `Index Error` |
| `find(list, v)` | Index of the first equal element; an `Argument Error` if there is none (check with `contains` first, or use `if (let i = find(xs, v))`). Lists only |
| `slice(list, a, b)` | New list of the elements at positions `a` to `b`, counting from 0 and including both ends; same as `list[a:b]`. A position outside the list, or `a` after `b`, is an `Index Error`. Also works on strings |
| `range(end)`, `range(start, end)`, `range(start, end, step)` | List of integers; `step` may be negative and must not be 0 |
| `map(list, fn)`, `filter(list, fn)`, `reduce(list, fn, init)` | Higher-order helpers; return new values. `reduce` needs all three arguments |
| `sort(list)` | In-place ascending, stable sort of numbers, strings or chars; returns the same list, sorted. Mixing numbers and strings is an error. A list of 256 or more non-negative ints is sorted by radix sort (no comparisons, several times faster); everything else by insertion sort for 16 items or fewer and merge sort above that |
| `shuffle(list)` | In-place Fisher-Yates shuffle with the seeded generator, so `srand` makes it repeatable. Every index draw is unbiased |
| `tshuffle(list)` | The same shuffle, but the randomness comes from the OS entropy source, so it cannot be repeated and every ordering of a list of any length can occur |
| `ssort(list)` | Stalin sort, in place: deletes every element smaller than the last one kept, leaving a non-decreasing list. Returns `null`. Works on dense lists too |
| `dense_list(n, fill)` | Contiguous float list of `n` copies of the float `fill`, for vector math (see [math](builtins.md#math)) |

`contains(list, v)` and `join(list, sep)` also work on lists; see [string](builtins.md#strings).

### Maps

Maps use string keys. `m["k"]` and `m.k` read a key; `m["k"] = v` and `m.k = v` write one.

| Function | Effect |
|---|---|
| `map_set(m, key, v)` | Insert or replace |
| `map_get(m, key)` / `map_get(m, key, fallback)` | Value for `key`. A missing key is a `Name Error`, like `m[key]`, unless a fallback is given, which is then the result |
| `map_has(m, key)` | `true` if present |
| `map_delete(m, key)` | Remove; returns `true` if the key existed |
| `map_keys(m)`, `map_values(m)` | Lists of keys or values |
| `map_items(m)` | List of `[key, value]` pairs |

A `for-in` loop does not iterate a map directly: loop over `map_keys(m)`.

### Memory

`alloc`, `free`, `load`, `deref`, `store`, `ptr_offset`, `ptr_add`, `address_of` and
`defer(ptr)` work only inside `unsafe { }`; see [unsafe](unsafe.md).
`defer(call(...))` for scope cleanup works everywhere
([syntax](syntax.md#scope-cleanup-with-defer)). `free` also frees a
`box` (see [data-types](data-types.md)).

| Function | Effect |
|---|---|
| `alloc(n)` | Allocates `n` value slots and returns a pointer. Inside `unsafe` only; see [unsafe](unsafe.md) |
| `free(ptr)` | Frees an allocation made by `alloc`, exactly once. Inside `unsafe` only; see [unsafe](unsafe.md) |
| `load(ptr)` | Reads the value at `ptr`. A slot that was never written is a `Runtime Error`. See [unsafe](unsafe.md) |
| `deref(ptr)` | The older name for `load`. See [unsafe](unsafe.md) |
| `store(ptr, value)` | Writes `value` at `ptr`. See [unsafe](unsafe.md) |
| `ptr_offset(ptr, n)` | Pointer `n` slots past `ptr`, checked against the bounds. See [unsafe](unsafe.md) |
| `ptr_add(ptr, n)` | The older name for `ptr_offset`. See [unsafe](unsafe.md) |
| `address_of(name)` | Pointer to a named variable. See [unsafe](unsafe.md) |

## Blue threads

Blue threads are light threads. Each has its own stack, and they run on a few operating system threads, the
workers. A thread runs until it waits (`wait`, `yield`, `send`, `recv`), or until it has run for a time slice of a
millisecond while another thread was ready; it is then switched out at its next call or loop head. A loop
that never waits does not stop the other threads. When the program's own thread ends, the program ends, even
if other threads have not finished.

**Blue threads share nothing that can change.** That is what lets two of them run at any moment without a
data race and without locks:

| Rule | Detail |
|---|---|
| `spawn` takes the name of a top-level function | Not a function value and not a function declared inside another: those carry variables of the thread that made them (`Type Error`, E0213) |
| A spawned function cannot use top-level variables | Neither can any function it calls. Allowed: other functions, types, and a top-level variable that never changes and holds a number, a bool, a char or a string (a `const`, or a `let` nothing assigns). Checked when the program is built (E0213) |
| Arguments of `spawn` and values given to `send` are copied | Lists, dense lists, maps, templates and blocs are copied with everything in them. Two references to one list stay one list in the copy; a list that holds itself is copied once. Numbers, bools, chars, strings, types, thread handles and channels are passed as they are |
| A function, a file, a box and a pointer stay in their thread | Giving one to `spawn` or `send` is a `Runtime Error` (E0453) |
| `wait` hands the result over once | The thread is over, so its result is not copied. A second `wait` for the same thread is a `Runtime Error` (E0453) |

Blue threads run on several processors at once. The program's own thread is the first worker; another
worker is started when a thread becomes ready, every worker is busy and none is looking for work, up to the
number of processors. A thread that becomes ready goes to the worker that made it ready. A thread woken by
`send` or `recv` runs next on that worker, in the rest of the waking thread's time slice, and no other
worker is woken for it; two threads that hand values back and forth so keep one worker. A worker with
nothing to run takes half of the threads waiting on another worker, looks for work for 50 microseconds, and
then sleeps until there is work; at most half as many workers look for work as run threads. A thread,
the program's own included, can go on on another worker than the one it stopped on.

| Setting | Effect |
|---|---|
| `ZUE_RT_BLUE_WORKERS=N` | At most N workers (1 to 1024; default: the number of processors). With 1, threads run one at a time in a fixed order |
| `ZUE_RT_BLUE_SLICE_US=N` | The time slice in microseconds (default 1000) |

Lines printed by different threads can come in any order when there is more than one worker. Random numbers
belong to the thread: a new thread's generator is made from the next number of the thread that spawns it,
so a seeded program gives the same numbers in every thread on every run.

| Function | Effect |
|---|---|
| `spawn(fn, args...)` | Starts a thread that runs `fn(args...)` and returns its handle (type `"thread"`) |
| `wait(thread)` | Waits until the thread has finished and returns what its function returned. Only one thread can wait for a given thread, and a thread cannot wait for itself |
| `yield()` | Lets the other ready threads run first; returns `null` |
| `channel(n)` | A channel (type `"channel"`) that holds up to `n` values. `channel()` holds none: `send` and `recv` meet |
| `send(ch, v)` | Gives `v` to a thread waiting in `recv`, or stores it, or waits until there is room; returns `null` |
| `recv(ch)` | Takes the oldest value, or waits for one |
| `channel_close(ch)` | No more sends. Values already stored can still be received |

`==`, `!=`, `contains` and `find` treat a channel, and a thread handle, as equal to itself only.

Every failure is an error, as everywhere in Zue:

| Situation | Error |
|---|---|
| `recv` on a closed channel with no values left, `send` on a closed channel, closing twice | `Runtime Error` |
| A thread waits in `send` or `recv` when the channel is closed | `Runtime Error` for that thread |
| Every thread waits and none can wake another | `Runtime Error`: deadlock |
| `wait`, `yield`, `send` or `recv` inside an `unsafe` block that would make the thread give up the processor (a `send` to a full channel, a `recv` from an empty one, a `wait` for a thread that has not finished, any `yield`) | `Runtime Error`; a call that finishes at once is allowed. A pointer may not be sent in any case |
| An error inside a thread | The program stops, as an error in the main thread does |
| A thread inside an `unsafe` block has used up its time slice | No error: it is switched out when the block ends |
| Recursion too deep in a thread | `Runtime Error`: stack overflow |

Each thread has a stack of 1 MiB of address space (memory is used as it grows, with 128 KiB kept for the
runtime), so a thread can nest roughly 1200 calls where the main thread allows 100000. The operating
system's limit on mappings (`vm.max_map_count`) bounds the number of threads at once: each one uses two mappings. On a machine where it is 1048576, 70000 threads ran and the spawn after about 500000 failed; a thread that cannot get a stack is an error.

A thread that waits forever (a `recv` on a channel nothing sends to, a `wait` that never ends) is never
reclaimed: its stack, about 6.5 KB, stays for as long as the program runs, like a goroutine leak in Go. Close
channels that will get no more values, so that receivers wake up.

```
func worker(id: int, results: channel) {
    send(results, id * id)
}
let results = channel(4)
for (let i = 1; i <= 4; i++) {
    spawn(worker, i, results)
}
let sum = 0
for (let i = 0; i < 4; i++) {
    sum += recv(results)
}
print(sum)    // 30
```

## Strings
For the full list with five worked programs, see [string](string.md). Text manipulation, searching and formatting. All of these are builtins. Strings are
byte strings: `len("héllo")` is 6, and indexing is zero-based by byte. `to_upper` and
`to_lower` change ASCII letters only.

### Inspection

| Function | Description | Example |
|---|---|---|
| `len(x)` | Length of a string, list, map or box | `len("abc")` is `3` |
| `str_len(s)` | Length of a string (same as `len` for strings) | `str_len("abc")` is `3` |
| `is_empty(s)` | `true` if the string has length 0; a non-string is a `Type Error` | `is_empty("")` is `true` |
| `is_digit(s)`, `is_alpha(s)`, `is_alnum(s)`, `is_space(s)` | `true` if the string (or char) is non-empty and every character is in the class | `is_digit("123")` is `true`, `is_digit("1a")` is `false` |

### Slicing and access

| Function | Description | Example |
|---|---|---|
| `char_at(s, i)` | The character at index `i` as a one-character string; a negative `i` counts from the end; an index out of range is an `Index Error` | `char_at("ABC", 1)` is `"B"` |
| `substring(s, start, n)` | `n` characters starting at `start`; the result is cut at the end of the string. A negative `start` or `n` is an `Argument Error` | `substring("Hello", 0, 2)` is `"He"` |
| `slice(s, start, end)` | Positions `start` to `end`, from 0, both included | `slice("Hello", 1, 3)` is `"ell"` |

For a slice written as an expression, with positions from 0 and both ends included, see [slices](syntax.md#slices): `"Hello"[1:3]` is `"ell"`.

`s[i]` returns a `char` (not a string): `"Zue"[0]` is `'Z'` and `"Zue"[-1]` is `'e'`. A
`char` and a one-character string are different types: `'a' == "a"` is an error, but both
work with `contains`, `index_of`, `starts_with` and `ends_with`.

### Searching

| Function | Description | Example |
|---|---|---|
| `contains(s, sub)` | `true` if `sub` is found in `s`; also works on a list | `contains("Team", "ea")` is `true` |
| `index_of(s, sub)` | Index of the first occurrence; an `Argument Error` if there is none (check with `contains` first, or use `if (let i = index_of(s, sub))`) | `index_of("banana", "nan")` is `2` |
| `index_of(s, sub, start)` | The same, looking only from index `start` (0 to `len(s)`) | `index_of("banana", "an", 2)` is `3` |
| `index_of_any(s, set)` | Index of the first byte that is in the string `set`, or `len(s)` (the end) if none, as `skip_chars` gives; takes an optional `start` | `index_of_any("a, b", ", ")` is `1` |
| `skip_chars(s, set)` | Index of the first byte that is not in `set`, `len(s)` if there is none; takes an optional `start` | `skip_chars("  x", " ")` is `2` |
| `last_index_of(s, sub)` | Index of the last occurrence; an `Argument Error` if there is none | `last_index_of("banana", "a")` is `5` |
| `starts_with(s, pre)` | `true` if `s` starts with `pre` | `starts_with("file.txt", "file")` is `true` |
| `ends_with(s, suf)` | `true` if `s` ends with `suf` | `ends_with("file.txt", ".txt")` is `true` |

### Manipulation

| Function | Description | Example |
|---|---|---|
| `concat(s1, s2)` | Joins two strings; both must be strings | `concat("He", "llo")` is `"Hello"` |
| `to_upper(s)`, `to_lower(s)` | Case conversion (ASCII) | `to_upper("abc")` is `"ABC"` |
| `trim(s)`, `trim_left(s)`, `trim_right(s)` | Remove whitespace (space, tab, `\n`, `\r`, `\v` and `\f`) from both ends, the start or the end | `trim("  hi  ")` is `"hi"` |
| `replace(s, old, new)` | Replaces all occurrences of `old` with `new`. An empty `old` is an `Argument Error` | `replace("foobar", "o", "a")` is `"faabar"` |
| `reverse(s)` | Returns a new string or list in the opposite order; the original does not change | `reverse("Zue")` is `"euZ"` |
| `repeat(s, n)` | `n` copies of `s`; `""` when `n` is 0 or less | `repeat("Na", 3)` is `"NaNaNa"` |
| `pad_left(s, w, ch)` | Pads the start of `s` with the character `ch` (exactly one character) up to width `w` | `pad_left("7", 3, "0")` is `"007"` |
| `pad_right(s, w, ch)` | Pads the end of `s` | `pad_right("Ok", 5, ".")` is `"Ok..."` |
| `to_string(v)` | Text of any value | `to_string(12)` is `"12"` |
| `to_string(x, digits)` | Text of a float with 1 to 17 significant digits instead of 6; another type or a count outside 1 to 17 is an error | `to_string(0.1 + 0.2, 17)` is `"0.30000000000000004"` |
| `fixed(x, decimals)` | Text of a float with exactly that many places after the point (0 to 15); an int is a `Type Error`, and a tiny negative number gives `0.00`, not `-0.00` | `fixed(29814127.78, 1)` is `"29814127.8"` |
| `s as int`, `s as float` (also `int(s)`, `float(s)`) | Parse the whole text as a number (spaces around it are allowed). Text that is not a number, a value outside the 64-bit range, and the names `nan`, `inf` and hex digits are errors; `let n = s as int else { ... }` handles them | `"12" as int` is `12` |

`replace` always replaces every match; there is no single-occurrence version. `+` joins two
strings only: `"a" + 1` is a `Type Error`, so write `"a{1}"` or `"a" + to_string(1)`.

### Lists and strings

| Function | Description | Example |
|---|---|---|
| `split(s, sep)` | Splits into a list of strings. Every character of `sep` separates (`split("a-b,c", "-,")` gives three pieces), and empty pieces are dropped. An empty separator splits into characters | `split("a,b,c", ",")` is `["a", "b", "c"]` |
| `join(list, sep)` | Joins list items (converted to text) with the separator | `join(["a", "b", "c"], "-")` is `"a-b-c"` |

### Interpolation

A string literal evaluates any expression written inside `{ }` and inserts its text.

| Syntax | Result |
|---|---|
| `"Hello {name}"` | `"Hello Zue"` when `name` is `"Zue"` |
| `"sum = {1 + 2}"` | `"sum = 3"` |
| `"slot = {items[0]}"` | `"slot = 7"` when `items` is `[7]` |

The text inside `{ }` is parsed as a normal Zue expression. Write `\{` for a literal opening
brace. To fill placeholders by position, give `print` a string with `{}` and the values after it: `print("{} items, {} lines", 4, 3)`.

Values print as follows: integers in decimal, floats as the shortest text that reads back as the
same number (`1.0` prints as `1.0`, `2.0 / 3.0` as `0.6666666666666666`), `true` / `false`, `null`,
lists as `[1, "a"]` and maps as `{"key": "value"}`. Strings inside a list, a map, a bloc or a template
are quoted, with `\"`, `\\`, `\n`, `\t` and `\r` escaped; a string printed on its own is not.
A list, map or template that is inside itself prints as `[...]`, `{...}` or `Name{...}` where it is met
again (`let l: list = []`, `append(l, l)`, `print(l)` shows `[[...]]`). A value that only appears twice
prints in full both times.

```javascript
let name = "Nova"
let hp = 87
let items = [3, 4]

print("Pilot {name} has {hp} hp")
print("next={hp + 1}, first={items[0]}")
print(replace("one one one", "one", "two"))
```

Output:

```
Pilot Nova has 87 hp
next=88, first=3
two two two
```

### Example: username validator

```javascript
func validate_username(username: string) {
    let clean = trim(username)
    if (is_empty(clean)) {
        print("Error: username cannot be empty")
        return false
    }
    let n = len(clean)
    if (n < 3) {
        print("Error: username too short (min 3 characters)")
        return false
    }
    if (n > 20) {
        print("Error: username too long (max 20 characters)")
        return false
    }
    if (is_digit(char_at(clean, 0))) {
        print("Error: username cannot start with a number")
        return false
    }
    print("username valid: {clean}")
    return true
}

validate_username("  john123  ")
validate_username("a")
validate_username("9gamer")
```

### Example: text formatter

```javascript
func format_title(text: string) {
    let upper = to_upper(text)
    let border = repeat("=", len(upper) + 4)
    print(border)
    print("| " + upper + " |")
    print(border)
}

func censor_text(text: string, bad_word: string) {
    return replace(text, bad_word, repeat("*", len(bad_word)))
}

format_title("welcome to zue")
print(join(["apples", "bread", "milk"], ", "))
print(censor_text("This is a darn good example", "darn"))
```

## Math
For the full list with five worked programs, see [math](math.md). Numeric functions, random numbers, and vector math. All of these are builtins. Arguments must
be numbers (an int or a float); anything else is a `Type Error` such as
`sqrt() argument 1 must be a number, got string`. Zue has no infinity and no NaN: a call whose
argument is outside the function's domain is an `Argument Error` (`sqrt() argument must not be
negative`), and a float result that is too large is a `Runtime Error` (`float overflow in
exp()`, `float overflow in '*'`). Results that are not whole numbers print
exactly, so `sqrt(2)` prints `1.4142135623730951`, and a float without a
fractional part prints with `.0` (`sqrt(16)` prints `4.0`).

### Basic utilities

| Function | Description | Example |
|---|---|---|
| `abs(x)` | Absolute value, same type as `x` | `abs(-10)` is `10` |
| `min(a, b)` | The smaller of two values; both ints or both floats | `min(10, 5)` is `5` |
| `max(a, b)` | The larger of two values; both ints or both floats | `max(10, 5)` is `10` |
| `min(list)`, `max(list)` | The smallest or largest item of a list of numbers. The list must not be empty and its items must all be ints or all be floats | `max([3, 1, 2])` is `3` |
| `sum(list)` | Sum of a list of numbers, same type as the items. Ints raise `integer overflow in 'sum'`; floats are added with Neumaier's compensated sum, so `sum([1.0, 1e100, 1.0, -1e100])` is `2.0` | `sum([1, 2, 3])` is `6` |
| `mean(list)` | Average of a list of numbers, always a float | `mean([1, 2, 4])` is `2.3333333333333335` |
| `gcd(a, b)` | Greatest common divisor of two ints, never negative; `gcd(0, 0)` is `0` | `gcd(-12, 18)` is `6` |
| `lcm(a, b)` | Least common multiple of two ints, never negative; `0` if either is `0`; overflow is an error | `lcm(4, 6)` is `12` |
| `isqrt(n)` | Exact integer square root, the largest `r` with `r * r <= n`; a negative `n` is an `Argument Error` | `isqrt(17)` is `4` |
| `clamp(x, lo, hi)` | Constrains `x` to the range `[lo, hi]`; `lo` greater than `hi` is an `Argument Error` | `clamp(15, 0, 10)` is `10` |
| `sign(x)` | `-1`, `0` or `1` | `sign(-50)` is `-1` |

### Powers and roots

All return a float except `pow` with two ints.

| Function | Description | Example |
|---|---|---|
| `pow(base, exp)` | `base` raised to `exp`. Two ints with `exp >= 0` give an exact int (`integer overflow in 'pow'` when it does not fit); a negative int exponent is an `Argument Error` (use floats); otherwise a float. `pow(0, -1)` is a division-by-zero error, and a negative base with a fractional exponent is an `Argument Error` | `pow(2, 3)` is `8` (int), `pow(2.0, 0.5)` is `1.414...` |
| `sqrt(x)` | Square root; a negative argument is an `Argument Error` | `sqrt(16)` is `4.0` |
| `cbrt(x)` | Cube root | `cbrt(27)` is `3.0` |
| `exp(x)` | e raised to `x`; too large is a float overflow error | `exp(1)` is `2.718...` |
| `ln(x)` | Natural logarithm; `x <= 0` is an `Argument Error` | `ln(10)` is `2.302...` |
| `log10(x)` | Base-10 logarithm; `x <= 0` is an `Argument Error` | `log10(100)` is `2.0` |

### Rounding

Zue has no negative zero: `-0.0` and any result of `-0.0` is `0.0`.

`floor`, `ceil`, `round` (with one argument) and `trunc` return an int; a result outside the 64-bit int range is a
`Runtime Error` (`floor() result does not fit in a 64-bit int`). `fract` and `mod` return a float.

| Function | Description | Example |
|---|---|---|
| `floor(x)` | Rounds down | `floor(5.9)` is `5` |
| `ceil(x)` | Rounds up | `ceil(5.1)` is `6` |
| `round(x)` | Nearest integer, halves away from zero | `round(5.5)` is `6`, `round(-5.5)` is `-6` |
| `round(x, digits)` | A float rounded to `digits` decimal places (0 to 15), halves away from zero. The scaling is done in binary, so `1.005` (really `1.00499...`) rounds down. An int `x` is returned unchanged | `round(3.14159, 3)` is `3.142` |
| `trunc(x)` | Removes the fractional part (toward 0) | `trunc(5.9)` is `5` |
| `fract(x)` | The fractional part, with the sign of `x`, so `x == trunc(x) + fract(x)` | `fract(-5.9)` is `-0.9` |
| `mod(x, y)` | Floored remainder: the result has the sign of `y`, so `mod(-7, 3)` is `2` (while `-7 % 3` is `-1`). Both arguments are ints (result int) or both floats (result float); mixing is a Type Error. A zero divisor is an error | `mod(7, 3)` is `1`, `mod(5.5, 2.0)` is `1.5`, `float(mod(7, 3))` is `1.0` |
| `floor_div(x, y)` | Division rounding down, so `x == floor_div(x, y) * y + mod(x, y)`. Same argument rules; `INT_MIN` by `-1` is an overflow error | `floor_div(-7, 3)` is `-3` |
| `divmod(x, y)` | `[floor_div(x, y), mod(x, y)]` | `divmod(-7, 3)` is `[-3, 2]` |

### Trigonometry

Angles are in radians. All of these return a float.

| Function | Description |
|---|---|
| `sin(x)`, `cos(x)`, `tan(x)` | Sine, cosine, tangent |
| `asin(x)`, `acos(x)`, `atan(x)` | Inverse functions; `asin` and `acos` need `x` between -1 and 1, otherwise an `Argument Error` |
| `atan2(y, x)` | Arc tangent of `y / x` with the correct quadrant: `atan2(10, 10)` is `0.785...` |
| `sinh(x)`, `cosh(x)`, `tanh(x)` | Hyperbolic functions |
| `deg_to_rad(d)`, `rad_to_deg(r)` | Angle conversion: `deg_to_rad(180)` is `3.14159...` |
| `lerp(a, b, t)` | Linear interpolation: `lerp(0, 100, 0.5)` is `50.0` |

### Random numbers

| Function | Description |
|---|---|
| `rand()` | A float in `[0, 1)` |
| `rand(max)` | An integer from `0` to `max`, both ends included; `max` must be an int. A negative `max` gives `max` to `0` (the bounds are swapped) |
| `rand(min, max)` | An integer from `min` to `max`, both ends included (swapped if `min > max`); both must be ints |
| `srand(seed)` | Seeds the generator, for reproducible sequences; `seed` must be an int. `srand()` reseeds from the OS |
| `trand()` | A 64-bit integer (may be negative) from the OS entropy source |
| `trand(max)` | An integer from `0` to `max`, both ends included (swapped for a negative `max`), from the OS entropy source |
| `trand(min, max)` | An integer from `min` to `max`, both ends included (swapped if `min > max`), from the OS entropy source |

The generator is xoroshiro128++, and `srand` expands the seed with SplitMix64. Without `srand`,
every program run starts from an OS-entropy seed. `shuffle(list)`, `tshuffle(list)` and `sort(list)` are in
[core](builtins.md).

`trand` reads the kernel's entropy source with `getrandom`, so it cannot be repeated and `srand` does
not affect it. If the system cannot supply the bytes, `trand` stops with a `Runtime Error`; it never
falls back to the clock. It costs a system call per number, so use `rand` in hot loops.

Ranges are exact: a draw that would favour small values is thrown away and drawn again, so every
integer from `min` to `max` is equally likely.

`srand` takes one 64-bit seed, so seeded runs can start from at most 2^64 states, which covers every
ordering of up to 20 items (20! is below 2^64, 21! above). A seeded `shuffle` of a longer list is well
mixed but cannot reach every ordering; use `tshuffle` for that.

```javascript
srand(7)
print(rand(1, 100))   # 17
print(rand(1, 100))   # 100
```

Numbers from a seed are fixed by the generator, so the same seed gives the same numbers on
every run.

### Dense lists and vector math

A dense list is a contiguous array of floats, created with `dense_list(n, fill)` (the fill
value must be a float). It prints as `d[...]`, its `type()` is `list`, indexing works as on a
list, and its size is fixed: `append` does not accept it.

| Function | Description |
|---|---|
| `dense_list(n, fill)` | `dense_list(3, 1.5)` is `d[1.5, 1.5, 1.5]` |
| `vec_add(a, b)`, `vec_sub(a, b)`, `vec_mul(a, b)`, `vec_div(a, b)` | Element-wise operation on two lists of numbers of the same length; returns a new dense list of floats, or a list of ints for int lists. Different lengths, a non-number element, a division by zero and a float overflow are errors |
| `vec_mul_inline(a, b)` | Multiplies dense list `a` by dense list `b` in place, without allocating; both must have the same length |
| `mat_mul(a, b)` | Matrix product of two lists of rows (lists or dense lists); returns a list of rows: dense rows for floats, plain lists for ints |

`+ - * /` between two lists of numbers do the same as the `vec_*` functions:
`[1, 2] + [3, 4]` is `[4, 6]`: two lists of ints give a list of ints, computed like the operator on two ints (an overflow or a division by zero is an error, and `/` divides like ints). Two lists of floats give a dense list of floats: `[1.0, 2.0] + [3.0, 4.0]` is `d[4.0, 6.0]`. A list of ints with a list of floats, or a list that holds both, is a Type Error. `mat_mul` of two int matrices gives exact ints the same way.

```javascript
print(vec_mul([1, 2], [3, 4]))                      # [3, 8]
print(mat_mul([[1, 2], [3, 4]], [[5, 6], [7, 8]]))  # [[19, 22], [43, 50]]
```

`mat_mul` is a plain triple loop that runs on one thread. Every row of a matrix must be a list or a
dense list, all rows of one matrix must have the same length, and neither matrix may be empty. If one
of these does not hold, or the column count of `a` does not equal the row count of `b`, it is an
`Argument Error` (`mat_mul() dimension mismatch`).

### Example: distance between two points

```javascript
func distance(x1: float, y1: float, x2: float, y2: float) {
    let dx = x2 - x1
    let dy = y2 - y1
    return sqrt(dx * dx + dy * dy)
}

print(distance(0, 0, 3, 4))   # 5.0
```

### Example: dice statistics

```javascript
func roll_dice(num_rolls: int) {
    srand(42)
    let total = 0
    let lowest = 6
    let highest = 1
    for (let i = 0; i < num_rolls; i++) {
        let roll = rand(1, 6)
        total += roll
        lowest = min(lowest, roll)
        highest = max(highest, roll)
    }
    print("total {total}")
    print("average {float(total) / float(num_rolls)}")
    print("min {lowest}, max {highest}")
}

roll_dice(10)
```

### Example: shuffle and sort

```javascript
let deck = range(1, 11)
shuffle(deck)
print(len(deck))      # 10
sort(deck)
print(deck)           # [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
```

## Files
Text files, through the C library's buffered streams. File paths are relative to the working
directory of the running program, not to the source file.

### Reference

| Function | Description |
|---|---|
| `open(path, mode)` | Opens a file in mode `"r"`, `"w"` or `"a"`. Returns a file handle, or `null` if it cannot be opened (a directory cannot be opened); `let f = open(p, "r") else { ... }` handles that. Any other mode is an `Argument Error` |
| `close(handle)` | Flushes and closes the file. Closing twice is a runtime error, and so is a failed flush (`close() failed: No space left on device`) |
| `write(handle, text)` | Writes a string to the file and returns `null`. `text` must be a string. A failed write is an error with the system's reason (`write() failed: Bad file descriptor` for a file opened with `"r"`) |
| `read(handle)` | Reads the rest of the file into one string. A read error is an error (`read() failed: ...`), not an empty string |
| `read_line(handle)` | Reads the next line without its line ending (`\n` or `\r\n`); `null` at end of file. A read error is an error |
| `file_exists(path)` | `true` if the path exists. In every path, a NUL byte is an `Argument Error` |
| `remove_file(path)` | Deletes the file; `true` on success, `false` on failure |
| `flush(handle)` | Writes buffered data out without closing the file. A failed flush is an error |

A file handle has `type()` `"file"`. Using a handle after `close` is a runtime error
(`write() on a closed file`, `close() on a closed file`). Handles are not closed
automatically, so close every file you open, or use `defer(close(f))`.

### Modes

| Mode | Behavior |
|---|---|
| `"r"` | Reads an existing file. `open` returns `null` if it does not exist |
| `"w"` | Creates the file or truncates an existing one |
| `"a"` | Appends to the file, creating it if needed |

### Checking a handle

Conditions must be booleans, so compare the handle with `null`; `if (file)` is a type error.

```javascript
let file = open("data.txt", "w")
if (file != null) {
    write(file, "Header\n")
    write(file, "\tIndented item\n")
    write(file, "Quote: \"Hello World\"\n")
    close(file)
} else {
    print("Failed to open file.")
}
```

Escape sequences such as `\n`, `\t` and `\"` are part of the string literal, not of `write`.

### Reading

Whole file:

```javascript
let reader = open("data.txt", "r")
if (reader != null) {
    print(read(reader))
    close(reader)
}
```

Line by line:

```javascript
let file = open("data.txt", "r")
if (file != null) {
    let line = read_line(file)
    while (line != null) {
        print("Line: {line}")
        line = read_line(file)
    }
    close(file)
}
```

`read()` loads everything into memory; for large files prefer `read_line()`.

### Existence and deletion

```javascript
if (file_exists("old.txt")) {
    remove_file("old.txt")
}
```

### Example: a small configuration file

```javascript
let path = "app.cfg"

let cfg = open(path, "w")
if (cfg == null) {
    print("[ERROR] cannot create {path}")
    exit(1)
}
write(cfg, "mode=production\n")
write(cfg, "threads=8\n")
flush(cfg)
close(cfg)

let reader = open(path, "r")
let count = 0
let line = read_line(reader)
while (line != null) {
    let parts = split(line, "=")
    print("{parts[0]} -> {parts[1]}")
    count += 1
    line = read_line(reader)
}
close(reader)
print("[OK] loaded {count} entries")

remove_file(path)
```

Output:

```
mode -> production
threads -> 8
[OK] loaded 2 entries
```

### Best practices

1. Compare the result of `open` with `null` before using it.
2. Close every file, or `defer(close(f))` right after opening it.
3. `read_line` returns `null` at the end of the file, and an empty line is `""`.
4. Check `file_exists` before `remove_file` if you need to tell the two cases apart.
