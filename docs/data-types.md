# Data Types

Zue has four ways to define your own structured values:

| Type | Mutable | Memory | Best for |
|---|---|---|---|
| `data` | yes | GC heap (a map) | quick records |
| `template` | yes | GC heap, schema-checked | entities, game state, anything that changes |
| `bloc` | no | small GC object, at most 64 bytes | vectors, colors, small immutable values |
| `box` | yes | manual byte buffer, freed at scope end | scratch bytes, up to 16 MiB |

Their rules are checked at run time by the runtime library; a violation stops the program with
the messages shown below. `make test` checks every rule (`test/test_unsafe_errors.zu`).

## Typed fields

A `bloc` or `template` field can be given a type after a colon:

```javascript
bloc Vec { x: float, y: float }
template Player { name: string, hp: int, pos: Vec, items: list }
bloc Packet { id: int, payload: box[16] }
```

A field type is `int`, `float`, `bool`, `char`, `string`, `list`, `map`, `function`, the name of a
`bloc` or `template`, or `box[N]`. `list<int>` and `map<float>` give the items a type, which the
compiler checks; at run time only `list` or `map` is checked. A value of another type is an error when the object is built
and when a field is assigned: `Template 'Player' field 'hp' must be an int, got string`. A whole
number written in the source adapts to a float field (`Vec{1, 2}` has floats); a variable never
does. A `bloc` types all its fields or none. `data` fields have no types.

A typed field of a `template` may be empty (`null`), so a template can point to more of itself, as a tree
does. Reading an empty field is a missing value: `else` handles it, and using it without a check is an
error when the program runs. A `bloc` field is never empty. The same holds for any value of a template
type: a variable, a list item or an argument may be empty. A variable or list of `int`, `float`, `bool`,
`char` or `string` may not (`let n = 5` then `n = null` is an error).

```javascript
template Node { k: string, l: Node, r: Node }
let leaf = Node("id", null, null)
let sum = Node("bin", leaf, leaf)
print(sum.l.k)
let right = leaf.r else {
    print("leaf has no right child")
    return
}
```

Output:

```
id
leaf has no right child
```

```javascript
template Link { v: int, next: Link }
func total(l: Link) {
    if (l == null) {
        return 0
    }
    return l.v + total(l.next)
}
let links: list<Link> = [Link(1, Link(2, null)), null]
print(total(links[0]) + total(links[1]))
```

Output:

```
3
```

What a type may hold:

| Type | Holds |
|---|---|
| `box` | bytes only |
| `bloc` | `int`, `float`, `bool`, `char`, `string`, other blocs, `box[N]` (a read-only copy). Not lists, maps, functions or templates. At most 64 bytes in total |
| `template` | anything, including blocs, boxes and other templates |

A `box` stored in a `bloc` is a copy owned by the bloc and cannot be changed. Assigning a box with
`let b = a` copies its bytes; passing it to a function lends it.

A `template` field without a type takes the type of the value the template is made with, for each
value: one template works for many types without a type parameter, and the compiler still checks each.

```javascript
template Stack { items }
let a = Stack([1, 2])      // a.items is a list<int>
let b = Stack(["x"])       // b.items is a list<string>
append(a.items, "y")       // Type Error: cannot append string to list<int>
```

The checker writes the type of such a value with the field types after the name: `a` is a
`Stack<list<int>>`, and `Pair(1, "a")` of `template Pair { a, b }` is a `Pair<int,string>`. A variable
keeps the field types of its first value (`x = Box("s")` after `let x = Box(1)` is an error), and a
parameter of an open type (a template with a field without a type) takes the full type of each call's argument. An annotation such as
`p: Stack` takes any `Stack`. At run time an untyped field is not checked, and a `data` field never is.

## data

```javascript
data Vec2 { x, y }
let p = Vec2(3, 4)
p.x = 9
print(p.x)          # 9
print(shape(p))     # Vec2
```

A `data` value is a map with a constructor. `type(p)` is `"map"`.

## template

```javascript
template Player { name, hp, pos }
let hero = Player("Astra", 100, [0, 0])
hero.hp = 80
print(hero.hp)      # 80
```

Templates are checked against their schema:

| Rule | Error |
|---|---|
| The constructor needs exactly one value per field | `Data constructor 'Player' expects 3 field value(s), but got 1` |
| Reading or writing an undeclared field | `Template field 'z' does not exist` |
| Field names must be unique | `template has duplicate field names` |
| A name keeps one field list (an identical redefinition is fine) | `template 'A' is already defined with different fields` |

A template field can hold anything, including another template, a bloc, or a box.

## bloc

A bloc is a small immutable value. A field holds an int, float, bool, char or string, a `box[N]` (kept
as a copy), or another bloc. A typed field of any other type, such as a list, is an error.

```javascript
bloc Vec2 { x, y }
let a = Vec2{1, 2}
let b = Vec2{1.5, 2.5}      # field kinds can differ between instances
print(a == Vec2{1, 2})      # true: blocs compare by value

bloc Rect { min, max }
let r = Rect{Vec2{0, 0}, Vec2{10, 10}}
print(r.max.x)              # 10
```

| Rule | Error |
|---|---|
| At most 64 bytes: every primitive field takes 8, a nested bloc takes its own size | `bloc exceeds the cache-line size limit (64 bytes)` |
| Fields hold only int, float, bool, char, string, `box[N]` (typed fields) or a bloc | `Bloc field 'name' only accepts int, float, bool, char, string, or another bloc` |
| A nested-bloc field keeps the same bloc type | `Bloc 'R' field 'min' must use the same nested bloc type`, or `Bloc 'R' field 'max' must hold a nested bloc` when a plain value is given |
| The constructor needs one value per field | `Bloc 'Vec2' expects 2 field value(s), but got 1` |
| Blocs are immutable | `bloc values are immutable` |
| Unknown fields | `Field 'z' does not exist on this bloc value` |
| Unique field names, one field list per name | `bloc has duplicate field names`, `bloc 'V' is already defined with different fields` |

So a bloc holds at most eight numbers, for example `Color{r, g, b, a}`. For anything bigger or
mutable, use a template.

## box

A box is a fixed-size byte buffer that you own. It is freed automatically when the scope that
created it ends, or earlier with `free()`.

```javascript
let buf = box[16]
buf[0] = 200          # bytes are integers 0-255
buf[-1] = 7           # negative indexes count from the end
print(buf[0], buf.len)
free(buf)
```

| Rule | Error |
|---|---|
| Size from 1 to 16777216 bytes | `box size must be between 1 and 16777216 bytes` |
| At most 16777216 boxes live at once (freed boxes are reused) | `too many boxes are live at once` |
| Index from `0` to `len - 1` (or negative from the end) | `box index 2 is out of bounds for a box of 2 bytes` |
| Bytes are integers 0-255 | `box bytes must be integers from 0 to 255` |
| No use after free, including `.len` and `len()` | `box was already freed (use-after-free)` |
| Free exactly once | `box was already freed (double free)` |
| A box must not outlive its scope | `a box cannot be returned from a function`, `... stored in a list or map`, `... assigned to a global from inside a function` |

To keep a box beyond its scope, put it in a template. The template then owns it, and the box
lives as long as the template:

```javascript
template Packet { bytes }

func make_packet() {
    let b = box[4]
    b[0] = 9
    return Packet(b)        # allowed: the template owns the box
}

let p = make_packet()
print(p.bytes[0])           # 9
```

## Inside unsafe blocks

A `box` may not be created inside `unsafe { }` (`box values are not allowed inside unsafe blocks`); a
`bloc` and a `template` can be made there, and managed by hand with `alloc(object)`. See [unsafe](unsafe.md).

## Equality

`==` and `!=` compare the contents of lists, maps, `data` values and blocs: equal parts make equal
values. A `template` and a `box` are different: `==` asks whether both sides are the same object.
Two templates with the same fields are not equal, and a box is equal only to itself.

```javascript
template P { x: int }
print(P(1) == P(1))        # false: two objects
let p = P(1)
print(p == p)              # true
print([1, 2] == [1, 2])    # true: contents
```

## How it works

All of this is in `compiler/runtime/zue_rt_data.zu`.

- **bloc**: a small GC object holding a pointer to a shared descriptor (name, field names, kinds,
  size) and one 16-byte value cell per field. The first construction fixes the layout. A nested
  bloc is stored as a field value holding the inner bloc.
- **box**: a slot in a table that grows in chunks of 4096 entries (up to 16777216 slots). The handle encodes a generation number,
  which is bumped when the box is freed, so a reused slot never resurrects an old handle. Each
  box remembers the scope that created it, and the scope's exit frees it. A box stored in a
  template is marked as template-owned and freed when the template is collected.
- **template**: a GC object with a pointer to its type and one value cell per field.
- **data**: a map with a hidden type tag and a constructor.
- **Validation**: names, duplicate fields, the 64-byte cap, box sizes and template schemas are
  checked by the rule functions in `compiler/runtime/zue_rt_rules.zu`. The runtime then raises
  the error with the source line.
