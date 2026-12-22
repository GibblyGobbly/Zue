# Syntax

Zue's syntax looks like JavaScript, without semicolons. One statement per line; blocks use
`{ }`. Comments start with `#` or `//`.

```javascript
# comment
// also a comment
let name = "Zue"
print("Hello, {name}!")
```

A program is compiled to a native executable (see [getting-started](getting-started.md)), then
its top-level statements run in order. Names are looked up when the statement runs: a `func`
is defined when execution reaches it, so calling a function above its definition at the top
level is a `Name Error`. A function may call another one that is defined later in the file, as
long as the call happens after that definition has run.

## Values and types

| Literal | `type()` |
|---|---|
| `42`, `-7`, `9223372036854775807` (integers are 64-bit) | `int` |
| `1.5`, `3.0` | `float` |
| `'c'` | `char` |
| `"text"` | `string` |
| `true`, `false` | `boolean` |
| `null` | `null` |
| `[1, 2, 3]` | `list` |
| `{"key": value}` | `map` |
| `func(x: int) { return x }` | `function` |
| builtins such as `len` | `native_function` |

Other values report `file` (from `open`), `channel` (from `channel()`), `bloc`, `box`, `template`,
`pointer` (inside `unsafe`), and `map` for a `data` value.

`dense_list(n, init)` creates a contiguous float list for vector math (see
[math](builtins.md#math)); its `type()` is `list`. `data`, `bloc`, `box` and
`template` define structured values (see [data-types](data-types.md)).

Number literals are decimal (`42`), hexadecimal (`0xFF`), binary (`0b1010`) or floating point
(`3.14`, `1e3`, `2.5e-4`). A single `_` may separate digits (`1_000_000`, `0x7FFF_FFFF`). A number
followed directly by a letter (`12abc`) or a value that does not fit in 64 bits (an int above 9223372036854775807, a float above about 1.7976931348623157e308) is a syntax error.

`/` follows the operand types: two ints give an int that truncates toward zero (`7 / 2` is `3`,
`-7 / 2` is `-3`), and if either side is a float the result is a float (`7 / 2.0` is `3.5`).
`%` takes the sign of the left operand (`-10 % 3` is `-1`) and also works on floats
(`10.5 % 3` is `1.5`).

A float prints the shortest text that reads back as the same number, and always shows that it is a
float: `print(1.0)` prints `1.0`, `print(100.0 / 3)` prints `33.333333333333336` and `print(1234567.0)`
prints `1234567.0`. Some very large or very small floats print with an exponent, such as `1e+20`. For a
set number of places, use `fixed(x, decimals)` (`fixed(29814127.78, 2)` is `"29814127.78"`). `to_string(x,
digits)` gives up to 17 significant digits (`to_string(0.1 + 0.2, 17)` is `"0.30000000000000004"`).

## Variables

```javascript
let x = 10
const version = "0.1"
x = 20
x += 5                    # also -=, *=, /=, %=
x++
x--
```

`let a, b = 1, 2` declares several names at once, one value for each name. When the counts differ, it is a
`Syntax Error` (E0117): `let a, b = 1, 2, 3` says `Variable count (2) does not match value count (3)`.

`x++` and `x--` used as a value give the old value; `++x` and `--x` give the new one. A name is
declared once per scope: `let x = 1` twice in the same block is a syntax error, but an inner
block may declare its own `x`. Parameters count as declared in the body of their function, and
a standalone `{ ... }` block is a scope of its own.

`const` declares a binding that is meant to stay fixed; reassigning it is currently not
rejected by the compiler.

## Conversions

A number you write in the code is already a number: `let n = 42` needs no conversion. Convert when a
value arrives as the wrong type, most often text from `input()`, a file or `split`:

```javascript
let line = input("how many? ")   # the user types 42; line is the text "42"
let n = line as int              # n is the number 42
print(n + 1)                     # 43 (line + 1 is an error: no math on text)
```

| You have | Write |
|---|---|
| A number written in the code | `let n = 42` |
| Text that holds a number | `let n = text as int` |
| Text that might not be a number | `let n = text as int else { ... }` |
| A number you want as text | `let s = n as string` |

A conversion keeps the value exactly, or it is an error. `x as int`, `x as float` and `x as string` are the
same as `int(x)`, `float(x)` and `string(x)`; `as` binds tighter than any binary operator
(`a + b as int` is `a + (b as int)`).

| Conversion | Result |
|---|---|
| `"42" as int`, `int(4.0)` | `42`, `4` |
| `"4x" as int`, `int(2.5)` | errors: text that is not a whole number, a float with a fraction (round it with `round`, `floor`, `ceil` or `trunc`) |
| `5 as float`, `"2.5" as float` | `5.0`, `2.5`; an int above 2^53 that has no exact float is an error |
| `x as string` | the text of any value |
| char and int | `code('A')` is `65`, `char(66)` is `'B'`; `int('A')` is an error |

When a conversion may fail, say what happens instead of stopping. After `let`, `else` takes a block that
runs when the conversion fails, and it must leave with `return`, `break`, `continue` or `exit()`, so the
name always holds a value after the line. `if (let ...)` gives the name only in its first block:

```javascript
let age = input("age? ") as int else {
    print("please type a number")
    return
}

if (let n = s as int) {
    print(n * 2)
} else {
    print("not a number")
}
```

Both take any value that may be missing. The `else` branch runs when it is missing:

| Value | Missing when |
|---|---|
| `x as int`, `x as float`, `int(x)`, `float(x)` | the value has no int or float of the same value, text or not |
| `m[key]`, `m.key` | the map has no such key, or the key holds `null` |
| `xs[i]`, `s[i]` | the index is out of range, or the item is `null` |
| `p.field` | the field is empty (`null`) |
| `find(xs, v)`, `index_of(s, sub)`, `last_index_of(s, sub)` | nothing is found |
| `open(path, mode)` | the file cannot be opened |

```javascript
if (let v = m["key"]) { print(v) } else { print("no key") }
let f = open("data.txt", "r") else {
    print("no file")
    return
}
if (let l = node.left) { walk(l) }
```

A wrong kind of value is still an error, missing or not: `xs["0"]`, a map key that is not a string,
`find` of a string. Anything else after `else` or in `if (let ...)` is a syntax error (`E0124`).

## Strings

Double-quoted strings interpolate any expression inside `{ }`:

```javascript
let hp = 125
print("next hp = {hp + 1}")           # next hp = 126
print("slot = {[3, 7, 9][1]}")        # slot = 7
```

Escapes: `\n`, `\t`, `\r`, `\"`, `\'`, `\\`, `\{` and `\}`. Any other character after a backslash
is a syntax error. A `{` starts an interpolation, so a literal brace is written `\{` (`{}` with
nothing between is kept as it is). The expression inside `{ }` may contain strings of its own:
`"{len("abc")}"`. The text inside `{ }` follows the same rules as code outside a string, so `"{"` is
an unclosed interpolation there too: write `"{"\{"}"`. A string may span lines. A character literal holds exactly one character or
one escape: `'a'`, `'\n'`, `'\t'`, `'\r'`, `'\0'`, `'\\'`, `'\''`. Only ASCII characters are allowed
outside strings and comments.

Indexing a string returns a `char`, and negative indices count from the end: `"Zue"[0]` is
`'Z'` and `"Zue"[-1]` is `'e'`. The library is in [string](builtins.md#strings).

### Slices

`x[a:b]` takes part of a string or a list. Positions count from **0**, like indexes, and **both ends are
included**, so `"bug"[0:2]` is `"bug"` and `"bug"[1:2]` is `"ug"`. A negative position counts from the end,
as it does for an index: `-1` is the last one, `-2` the one before it.

```javascript
let s = "bug"
print(s[0:2])            # bug
print(s[1:2])            # ug
print(s[:1])             # bu    (from the first position)
print(s[1:])             # ug    (to the last position)
print(s[:])              # bug   (all of it)
print(s[-2:])            # ug    (the last two)
print("hello"[1:-1])     # ello  (both ends included)
print([10, 20, 30, 40][1:2])     # [20, 30]
print([1, 2, 3][-2:])            # [2, 3]
```

| Rule | Result |
|---|---|
| `a` or `b` left out | The first or the last position |
| A negative position | Counts from the end: `-1` is the last one, so `"hello"[1:-1]` is `"ello"` |
| A position too far from the end, so `"hello"[-9:]`, `[1, 2, 3][-9:2]` or `"bug"[:-4]` | `Index Error` (`Slice -9:4 is out of bounds`) |
| `b` past the last position, so `"bug"[0:3]` | `Index Error` |
| `a` after `b`, so `"bug"[2:1]` or `"bug"[-1:-3]` | `Index Error` |
| `a` or `b` is not an int | `Type Error` (a compile error when the checker can see it) |
| Anything but a string or a list | `Type Error` |

A slice of a list is a new list (the items are not copied deeply). A slice cannot be assigned to.
The builtin `slice(x, a, b)` is the same operation: `slice(x, 1, 2)` is `x[1:2]`, with the same errors.

To take the last few items, write `l[-2:]`, which is the last two. For last to first, use `reverse(x)`,
which returns a new string or list and leaves `x` alone.

## Operators

| Kind | Operators |
|---|---|
| Arithmetic | `+ - * / %`, unary `-` |
| Power | `**`, the same as `pow`: `2 ** 10` is `1024`. It is right-associative and binds tighter than a unary minus on its left, so `2 ** 3 ** 2` is `512` and `-2 ** 2` is `-4`. An int to a negative int power is an `Argument Error` (use floats) |
| Bitwise | `& \| ^ << >> ~`, ints only. `~x` is `x ^ -1`. A shift count must be 0 to 63, `>>` keeps the sign, and `<<` that would lose bits is an overflow error. They bind tighter than comparisons (so `x & 1 == 1` works), unlike C |
| Comparison | `== != < <= > >=` |
| Logical | `and` / `&&`, `or` / `\|\|`, `not` / `!` (short-circuit). `not` binds looser than a comparison and tighter than `and`: `not a == b` is `not (a == b)` |
| Assignment | `= += -= *= /= ++ --` |

Operators do no hidden conversions. From loosest to tightest: `or`, `and`, `== !=`, `< <= > >=`,
`|`, `^`, `&`, `<< >>`, `+ -`, `* / %`, then `**` and the unary operators.

| Rule | Example | Result |
|---|---|---|
| An int and a float never mix; a number written in the code adapts to the other side | `1 + 1.5`, but `n + f` for an int `n` and a float `f` | `2.5`; `n + f` is an error: write `float(n) + f` |
| `+` joins two strings only | `"a" + 1` | error: build text with `"a{1}"` or `"a" + to_string(1)` |
| Other types don't do arithmetic | `null + 1`, `1 + true` | error |
| Integer overflow is an error, never a wrap-around | `9223372036854775807 + 1` | `integer overflow in '+'` |
| Division or `%` by zero is an error | `1 / 0`, `5 % 0` | `division by zero` |
| `==` / `!=` need the same kind of value; comparing with `null` always works | `1 == "1"` | error |
| `<`, `<=`, `>`, `>=` order two numbers, two strings or two chars | `1 < "a"` | error |
| Conditions (`if`, `while`, `for`, `and`, `or`, `not`) must be booleans | `if (5)` | `condition must be a boolean, got int`: write `if (x != 0)` or `if (len(s) > 0)` |

`1 == 1.0` is `true`. Two lists are equal when they hold equal items in the same order, and two maps when they have the
same keys with equal values, in any order: `[1, [2]] == [1, [2]]` and `{"a": 1, "b": 2} == {"b": 2, "a": 1}`
are `true`, and `contains` and `find` use the same rule. An int item never equals a float item
(`[1] == [1.0]` is `false`). Any depth of nesting works, and so do lists and maps that contain
themselves: two of them are equal when no difference can be found anywhere inside.

Between two lists of numbers, `+ - * /` work element by element and return a dense list:
`[1, 2] + [3, 4]` gives `[4, 6]`.

## Lists and maps

```javascript
let l = [1, 2, 3]
l[-1] = 99                 # negative index from the end
append(l, 4)
print(len(l))

let player = {"name": "Astra", "hp": 100}
print(player["name"], player.hp)   # key or field syntax
map_set(player, "hp", 125)
```

Map keys are strings. Reading or writing a list index outside `0 .. len - 1` (or the negative
equivalent) is an `Index Error`; a list does not grow by assignment. Use `append`.

Reading a key the map does not have, with `m["k"]`, `m.k` or `map_get(m, "k")`, is a `Name Error`
(`Key 'k' does not exist in the map`), so a misspelled key is caught where it is read instead of
giving `null`. Ask first with `map_has(m, "k")`, or give a default: `map_get(m, "k", 0)`. Writing
a missing key adds it; `m["k"] += 1` reads first, so the key must be there. In the same way `find`,
`index_of` and `last_index_of` are an `Argument Error` when they find nothing, instead of `-1`
(which would index the last item); check with `contains` first.

Map and list functions are listed in [core](builtins.md).

## Control flow

```javascript
if (hp <= 0) {
    print("down")
} else if (hp < 50) {
    print("low")
} else {
    print("ok")
}

while (i < 10) {
    i += 1
}

for (let k = 0; k < 3; k++) {
    print(k)
}

for (let item in [1, 2, 3]) {
    print(item)
}

switch (choice) {
    case 1:
        print("one")
        break
    case 2:
        print("two")
        break
    default:
        print("other")
}
```

`break` and `continue` work in all loops. `for-in` iterates a list, a dense list or a string
(one `char` at a time); to walk a map use `map_keys`, `map_values` or `map_items`.
`range(start, end, step)` builds a list of integers. A `switch` case does not fall through to
the next case, and `break` inside a `switch` leaves it.

A `for-in` or `while` body gets a fresh scope on each iteration, so closures created in the
body capture that iteration's variables. The same holds for the variable of a C-style
`for (let i = ...; ...)` loop: each iteration has its own `i`, and a closure made in the
third iteration sees `2` even after the loop has finished. A variable declared before the loop
(`for (k = 0; ...)`) is one variable and stays shared.

## Functions

```javascript
func greet(name: string, greeting: string = "Hello") {    # default parameter
    return "{greeting}, {name}"
}

func add(a, b) {                          # types may be left out: each call is checked
    return a + b
}

func make_counter() {                     # closure
    let count = 0
    return func() {
        count += 1
        return count
    }
}
```

A default value may use the parameters before it: with `func f(a: int, b: int = a * 10)`, the
call `f(2)` has `b` equal to `20`. The default is worked out at each call that leaves the argument out.

The types of parameters are optional, and so is the result type after `->`. Without them the compiler checks
the function for the types of each call: `add(1, 2)` is an int, `add("a", "b")` is a string, and `add(1, "b")`
is an error before the program runs. See [Strict mode](#strict-mode-every-type-known).

A function can be given to another function, returned, and kept in a list or a field. It is not put in a
variable: `let f = func(x) { ... }`, `let g = add` and `add = other` are a `Type Error` (E0214). Declare it with
its name, `func f(x) { ... }`. A variable may hold the function a call returned: `let next = make_counter()`.

A function without `return` gives `null`. Calling with the wrong number of arguments is an `Argument Error`
(`f() expects 1 argument, but got 2`). `map`, `filter` and `reduce` take functions:

```javascript
let doubled = map([1, 2, 3], func(x) { return x * 2 })
let total = reduce(doubled, func(acc, x) { return acc + x }, 0)
```

A function written in such a call takes its types from the list, so it needs none, and the result has a
type too: `doubled` is a `list<int>` and `total` an int.

### Named arguments

A call can name its arguments. This helps when a function has defaults and you want to change only one
of them. Here `food` must be given, and `drink` and `size` have defaults:

```javascript
func order(food: string, drink: string = "water", size: string = "medium") {
    print("{food}, {drink}, {size}")
}

order("pizza")
order("pizza", "cola")
order("pizza", size: "large")
order("pizza", drink: "tea", size: "small")
```

Output:

```
pizza, water, medium
pizza, cola, medium
pizza, water, large
pizza, tea, small
```

The third call changes only the size. Without names it would be `order("pizza", "water", "large")`,
repeating the default drink just to reach the size.

Templates and builtins take names too: `Point(x: 1, y: 2)`, `range(0, 10, step: 2)`.

A wrong name stops the build and says what to write:

```javascript
order("pizza", sise: "large")
```

Output:

```
Argument Error [E0125] in shop.zu at line 9:
  order() has no parameter 'sise'

   9 | order("pizza", sise: "large")
     |                ^^^^ not a parameter

Hint: Did you mean 'size'? The parameters are: food, drink, size
```

| Rule | A call that breaks it | The error |
|---|---|---|
| Named arguments come after the positional ones | `order(size: "large", "pizza")` | `A positional argument cannot come after a named one` |
| They go in the order of the parameters, so they run in the order they are written | `order("pizza", size: "large", drink: "tea")` | `Named arguments go in the order of the parameters` |
| Each parameter is given once | `order("pizza", food: "soup")` | `'food' is given by position and by name` |
| A parameter without a default gets a value | `order(drink: "tea")` | `order() needs a value for 'food'` |
| The name must be a parameter | `order("pizza", sise: "large")` | `order() has no parameter 'sise'` |
| The function is known when the program is built: declared with `func` here or in an imported file (and not assigned elsewhere), a template or bloc, or a builtin | `let f = order` then `f("pizza", size: "large")` | `Named arguments need a function known when the program is built` |

A parameter with a default can be left out before a named one; the function then uses its default.
These errors have the code `E0125`.

If the file defines a zero-argument `main()`, it runs automatically after the top level.

Recursion is limited to 100000 nested calls; beyond that the program stops with
`stack overflow: recursion is too deep`.

## Scope cleanup with defer

`defer(call(...))` runs the call when the current scope exits, in LIFO order:

```javascript
func save(path: string, text: string) {
    let f = open(path, "w") else {
        print("cannot write {path}")
        return null
    }
    defer(close(f))
    write(f, text)
}
```

Deferred calls run when the scope ends normally or with `return`; `exit()` and an error end the program
without running them.

Inside `unsafe { }`, `defer(ptr)` frees a pointer instead (see
[unsafe](unsafe.md)).

## Output and input

```javascript
print("a")               # one line
let name = input("Name: ")
```

`print` and `input` are called by their names. `let p = print` is a `Type Error`, as for every function, and
so is giving `print` to a function. When
`print` receives several arguments, it prints each one on its own line. Use interpolation for one-line output:
`print("{a} {b}")`. `input(prompt)` writes the prompt and returns one line from standard
input without the newline, or `""` at end of input.

## Keyword aliases

Every keyword below is an exact synonym, mapped in the lexer:

| Alias | Keyword |
|---|---|
| `balls`, `big_balls`, `shared_balls` | `let` |
| `grab_balls` | `func` |
| `if_balls` / `else_balls` | `if` / `else` |
| `spin_balls` | `while` |
| `loop_your_balls` | `for` |
| `switch_balls` | `switch` |
| `drop_balls` | `break` |
| `jiggle_balls` | `continue` |

```javascript
balls x = 10
spin_balls (x < 20) {
    x = x + 1
}
grab_balls area(w: int, h: int) {
    return w * h
}
```

`test/balls.zu` covers them.

## Names to avoid

The words `template`, `bloc`, `box`, `unsafe`, `use`, `export`, `import`, `case`, `default` and `as`
are keywords and cannot be used as variable or function names. `data`, `in` and `from` are
keywords only where they mean something (`data Name {`, `for (let x in xs)`, `use {a} from`) and
are ordinary names everywhere else. After a `.` any word is a field name: `m.data`, `m.in`.
The keyword aliases above are reserved too: a variable cannot be called `balls`, `big_balls`, `shared_balls`, `grab_balls`,
`if_balls`, `else_balls`, `spin_balls`, `loop_your_balls`, `switch_balls`, `drop_balls` or `jiggle_balls`.

## Line breaks

A statement ends at the end of its line. A line continues when it ends with a binary operator
or a comma, or when it is inside `( )`, `[ ]` or a `{ }` literal, where line breaks are ignored.
Trailing commas are allowed in lists, maps, calls, parameter lists and `use` lists.

```javascript
let total = 1 +
    2 +
    3
let xs = [
    1,
    2,
]
```

`return` followed by a line break returns nothing: the value must start on the same line. Several statements may share a line (`let a = 1 let b = 2`), but a number, string or char right
after a finished statement is a Syntax Error: `let x = a--1` would otherwise be `let x = a--` and a stray `1`.

## Next

- [modules](modules.md): `use`, `export`, `import`
- [data-types](data-types.md): `data`, `bloc`, `box`, `template`
- [unsafe](unsafe.md): manual memory

## Type checking

The compiler checks the types of the main program before it builds it. A mistake it can prove is
a `Type Error` with the line, and the program is not built.

- A variable has the type of its first value and keeps it: after `let x = 10`, `x = "a"` and
  `x = 2.5` are errors. A variable that starts as `null` or has no value (`let x`) takes the type
  of the first value assigned to it.
- A number written in the source adapts to the type it is used as: `sqrt(16)`, `2.5 * 2`, `min(1, 2.5)`
  and `mod(5.5, 2)` are fine, and so is `f ** 2` for a float `f` (a builtin form the arguments fit as they are wins: `round(5, 2)` is the int
  form). A whole number adapts to a float only when the float is exact: `floor(9007199254740993)` is an
  error, since the nearest float is 9007199254740992. A variable never converts: with `let n = 16`,
  `sqrt(n)` and `n + 1.5` are errors. Write `sqrt(float(n))` or `sqrt(n as float)` to convert on purpose.
- A variable declared `int`, `float` or `bool` cannot start as `null` (`let x: int = null` is an error).
- Operators need operands of the same type. `"a" + 1`, `"a" * 2`, `-"a"`, `1 == "a"` and
  `3 == 3.0` for a variable are errors, and so is dividing by a zero written in the source.
- `if`, `while`, `for`, `not`, `and`, `or` and `assert` need a `bool`.
- A `switch` whose cases and `default` all end in a `return` (with no `break`) counts as returning.
- Every builtin checks the number and types of its arguments when the program is built: `sqrt(float)`,
  `pow(int, int)` or `pow(float, float)`, `len(5)`, `append(5, 1)` and `trim()` are errors. Text builtins
  that take a string also take a char where the runtime does (`split(s, ',')`, `to_upper('a')`).
  `print`, `spawn` and the builtins of `unsafe` code are checked in their own way.
- Each call of a function is checked against the types of its parameters, or, where they are left out, the
  body is checked for the types of the call (see Strict mode below): `area(2, "a")` with `func area(w: int, h: int)` is an error at the call. The type of a call is the type
  its `return` statements give, with `null` added when the body can end without a return; a recursive
  call needs a base case that returns first. A name that is assigned anywhere (`g = h`) or hidden by a
  parameter or local of the same name is not checked against the function's body.
- The checker is not flow-sensitive: a variable gets one type for the whole program, so
  `let x` followed by `if (c) { x = 1 } else { x = "a" }` is an error, and the body of a function is
  checked where it is defined, even if it is never called.
- A list or map literal whose items all have one type has that element type: `[1, 2, 3]` is a
  `list<int>` and `{"a": 1.5}` is a `map<float>`. Reading an item gives the element type, and storing
  or appending another type is an error: after `let xs = [1, 2]`, `xs[0] = "a"` and `append(xs, "a")`
  fail. A list of mixed items is a plain `list` whose items are not checked.
- A list or map literal written where a typed one is wanted must have items of that type:
  `let xs: list<int> = [1, null]` and `[1, "a"]` are errors, and `let ys: list<float> = [1.5, 2]`
  holds `[1.5, 2.0]`. A value of unknown type stored or appended into a typed list or map needs `as`:
  `xs[0] = person[1] as int`.
- The default value of a typed parameter must have its type: `func f(b: list<int> = ["a"])` is an
  error, and `func f(b: float = 2)` gives `2.0`.
- A function declared inside another is checked for each call of its parent, with the types it takes
  from that call.
- A named function given to `map`, `filter`, `reduce` or `spawn` is checked for the types it will be
  called with: `map(["a"], dbl)` with `func dbl(x: int) { return x * 2 }` is an error. A function
  written in the call of `map`, `filter` or `reduce` is checked the same way. `map` gives a list of what the
  function returns, and `reduce` has the type of its start value when the function returns that type.
  Given to one of your own functions (`apply(add, 1)`), a function needs types for its parameters: the
  compiler does not follow what `apply` calls it with.
- A list that starts empty takes the type of the first value appended to it: after `let xs = []` and
  `append(xs, 1)`, `xs` is a `list<int>`. A value of another type appended or stored later makes it a list
  of mixed items. Write the type (`let xs: list<int> = []`) to have such a value rejected instead.
- A test of `type(x)` against a name, when the type of `x` is known, leaves out the branch that cannot run
  (a parameter without a type):
  a function with `if (type(x) == "string") { return "text" }` called with a list does not count that
  return. When the branch that runs always returns, the rest of the block is left out too:

  ```javascript
  func first(x) {
      if (type(x) == "list") {
          return len(x)
      }
      return x + 1        // checked for an int x only
  }
  print(first([1, 2]))
  print(first(5))
  ```

  Output:

  ```
  2
  6
  ```
- A parameter given `null` by a call: the code after `if (p == null) { return ... }` is not checked for that
  call, as it cannot run (`p != null` and the sides swapped too).
- A function's body is checked after the other statements of its block, so it knows a variable
  declared below it (a function at the top of a file that uses a variable declared further down).
- `m.key` on a `map<T>` is a `T`, and `open(path, mode)` gives a file (or `null` when it cannot open it).
- A function that returns values of one template type, and maybe `null` (an empty value), has that
  template type, also when it calls itself. The same holds for a string, a list, a map or a function:
  `return "Ann"` and `return null` make a function whose result is a string. An `int`, `float`, `bool` or
  `char` is never empty, so a function returning an int or `null` has no known type. `map_get(m, key, null)`
  of a `map<string>` is a string.
- A type can be written after a colon on a variable, a parameter or a field: `let xs: list<float> = [1, 2]`,
  `func total(v: list<int>, n: int = 0)`, `template Bag { items: list<int> }`. `list` and `map` take an
  element type in angle brackets and may nest (`map<list<int>>`). The type names are `int`, `float`,
  `bool`, `char`, `string`, `list`, `map`, `function`, `channel`, `thread`, `file`, `box`, `pointer` (inside
  `unsafe`) and the name of a `bloc` or `template`. A plain
  `list` annotation keeps the items unchecked. Whole numbers in the source become floats where a
  float is wanted, so `let xs: list<float> = [1, 2]` holds floats.
- A function may write its result type after `->`. Every return must give that type, a function whose
  result is not a template must return on every path, and a call has that type:

  ```javascript
  func area(w: float, h: float) -> float {
      return w * h
  }
  let a = area(2.0, 3.5)     # a is a float, 7.0
  ```

  A return of another type is an error that points at the written type:
  `area() must return a float, got string`. A template result may be empty (`return null`).
- Fields of a typed `bloc` or `template` have their declared types when read (`p.hp` is an int) and
  when assigned (`p.hp = "a"` is an error). A `template` field without a type has the type of the value
  the template was made with, per value: after `let a = Stack([1, 2])`, `append(a.items, "y")` is an error
  (see [data-types](data-types.md#typed-fields)).
- Builtins with a fixed result type give it: `len` is an int, `split` and `args` are a `list<string>`,
  `range` is a `list<int>`, `read` is a string, `min`, `max` and `sum` of a `list<int>` are ints, and
  `map_get` of a `map<int>` is an int.
- Types cross files. A function, template or constant brought in with `use` keeps its types, and a call
  of an imported function is checked for the types it is called with, as a function of the same file is.
  A wrong argument is an error at the call, with a hint that names the file and line of the function; a
  call that makes the function's body go wrong is an error in that file, with a line saying where it was
  called from:

  ```javascript
  # shapes.zu
  export func area(w: float, h: float) {
      return w * h
  }

  # main.zu
  use { area } from "shapes.zu"
  print(area("big", 2.0))
  ```

  Output:

  ```
  Type Error [E0202] in main.zu at line 2:
    area() argument 1 must be a float, got string

     2 | print(area("big", 2.0))
       |            ^^^^^ expected float, found string

  Hint: area is defined in shapes.zu at line 1, with 'w' a float
  ```

- Where the checker cannot tell a type (items of a list of mixed items, the result of a function whose
  returns differ, the result of a function value, a value from `recv`, `wait` or `load`), the program says
  it: see Strict mode below.

### Strict mode: every type known

Every type is known when the program is built. A value whose type the checker cannot tell is an error
where its type matters: as an operand, in a condition, as an argument of a builtin or of a typed
parameter, as the value given to an untyped `let`, or as the target of an index or a field read.
Comparing with `null` is allowed. (The comment `# strict`, which used to turn this on for one file, is
now an ordinary comment.)

The program says the type in one of two ways: convert the value with `as`, or write the type where the
value is taken:

| The value | Write |
|---|---|
| An item of a list of mixed items | `person[1] as int`, `person[0] as string` |
| A value from a channel or a thread | `let n: int = recv(ch)`, `let total: int = wait(t)` |
| A value loaded from memory | `let v: int = load(p)`, or `load(p) as int` |
| The result of calling a function value | `let r: string = f(1)` |

```javascript
let person = ["Ann", 30]
print(person[1] as int + 1)
print(person[1] + 1)          // error: the type of the left operand of '+' is not known
```

Output of the first `print`:

```
31
```

A written type on a `let` is checked when the program runs where the value comes from code the checker
cannot see: `let n: int = recv(ch)` stops with a precise error if the value is not an int, and
`let xs: list<int> = recv(ch)` checks every item (`variable 'xs' must be a list<int>, got a list holding
string`). The typed parameters of a function called through a value (a parameter, a list item, or the result of a
call) are checked the same way when it is called. A value whose type the
checker proves is never checked again. A value of unknown type returned from a function with a result
type needs `as`, as an assignment does.

The type of a parameter may be written or left out. Left out, it is the type each call gives, and the body is
checked for it:

```javascript
func add(a, b) {
    return a + b
}
print(add(1, 2) + 1)
print(add("x", "y") + "z")
```

Output:

```
4
xyz
```

An error in the body marks the call that caused it, with the types it gives. With `print(add(1, "x"))` on line 4:

```
Type Error [E0201] in add.zu at line 2:
  cannot use '+' on int and string
  in add(int, string), called at line 4

   2 |     return a + b
     |            - ^ - string
     |            |
     |            int
   3 | }
   4 | print(add(1, "x"))
     |       ----------- this call gives a: int, b: string

Hint: '+' joins two strings. Build text with interpolation, "{x} and {y}", or convert with x as string
```

| Function | Types of its parameters |
|---|---|
| Declared with a name and called by it | Optional. A function nothing calls is checked only for errors that do not depend on them |
| Written in, or named in, a call of `map`, `filter` or `reduce`, when the item type of the list is known; named in `spawn` | Optional |
| Given to one of your own functions, returned, or kept in a list or a field | Needed: what calls it is not followed |

A written type is a promise the call must keep. A wrong one stops the build, and the error shows the
parameter and the argument:

```javascript
func area(w: int, h: int) {
    return w * h
}
print(area("big", 2))
```

Output:

```
Type Error [E0202] in area.zu at line 4:
  area() argument 1 must be an int, got string

   1 | func area(w: int, h: int) {
     |              --- parameter 'w' is int
...
   4 | print(area("big", 2))
     |            ^^^^^ expected int, found string
```

A parameter of an open type takes the full type of each call's argument, so one function serves several
types. The open types are `list` and `map` written without an item type, and a template or bloc that has a
field without a type:

```javascript
func first(xs: list) {
    return xs[0]
}
print(first([1, 2]) + 1)
print(first(["a", "b"]) + "c")
```

Output:

```
2
ac
```

### Raw values

A local variable that the checker proves to be an `int`, `float` or `bool`, and that no nested function
uses and no `address_of` call touches, is kept as a raw machine value instead of a 16-byte value.
Expressions made only of such variables and literals are computed without type tests. The results,
errors and line numbers are the same as for the general code. A value that comes from code the checker
cannot see is tested when it is stored: `variable 'n' must be an int, got string`.
