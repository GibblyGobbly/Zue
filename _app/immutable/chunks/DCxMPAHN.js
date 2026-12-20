import{d as $,g as sn,b as M,a as d,s as T,f,t as an}from"./Bl0OBy0Y.js";import{p as J,y as z,o as Q,n as v,g as t,v as x,x as Y,A as C,w as b,s as R,b8 as ln,q as S,C as L,l as on,z as F}from"./CxEomQRR.js";import{i as P}from"./BXTwkb3-.js";import{e as un,i as dn}from"./D6sIurES.js";import{s as nn}from"./3ae8fGpK.js";import{s as tn}from"./9JK7qhhf.js";import{p as q}from"./Cu2WZCvL.js";import{h as pn,a as cn}from"./MohlxdLV.js";import{s as fn}from"./NIggVP4t.js";import{b as mn}from"./dMNGTkpO.js";import{b as hn}from"./BUXqlvho.js";const vn={files:{"main.zu":`print("Hello, World!")
`},stdout:`Hello, World!
`,stderr:"",status:0,stdin:"",env:{}},bn={files:{"main.zu":`print(0xFF)
print(0b1010)
print(1_000_000)
print(7 / 2)
print(-7 / 2)
print(7 / 2.0)
print(-10 % 3)
print(10.5 % 3)
print(2 ** 10)
print(2 ** 3 ** 2)
print(-2 ** 2)
print(6 & 3, 6 | 3, 6 ^ 3, 1 << 4, -16 >> 2, ~5)
`},stdout:`255
10
1000000
3
-3
3.5
-1
1.5
1024
512
-4
2
7
5
16
-4
-6
`,stderr:"",status:0,stdin:"",env:{}},gn={files:{"main.zu":`let big = 9223372036854775807
print(big)
print(big + 1)
`},stdout:`9223372036854775807
`,stderr:`Runtime Error [E0410] in main.zu at line 3:
  integer overflow in '+'

   3 | print(big + 1)
     |       --- ^ -

Hint: The result does not fit in a 64-bit int. Use floats for very large numbers.
`,status:1,stdin:"",env:{}},_n={"args-demo":{files:{"main.zu":`let a = args()
print("arguments: {len(a)}")
print(a)
`},stdout:`arguments: 0
[]
`,stderr:"",status:0,stdin:"",env:{}},"ask-name":{files:{"main.zu":`let name = input("Name: ")
print("Hello, {name}!")
let again = input("Again: ")
print("second line: '{again}'")
`},stdout:`Name: Hello, Astra!
Again: second line: ''
`,stderr:"",status:0,stdin:`Astra
`,env:{}},"bloc-basic":{files:{"main.zu":`bloc Vec2 { x, y }
let a = Vec2{1, 2}
let b = Vec2{1.5, 2.5}
print(a == Vec2{1, 2})
print(a.x, b.y)

bloc Rect { min, max }
let r = Rect{Vec2{0, 0}, Vec2{10, 10}}
print(r.max.x)

bloc Color { r: int, g: int, b: int, a: int }
let red = Color{255, 0, 0, 255}
print(red.r, shape(red))
`},stdout:`true
1
2.5
10
255
Color
`,stderr:"",status:0,stdin:"",env:{}},"bloc-immutable":{files:{"main.zu":`bloc Vec2 { x, y }
let a = Vec2{1, 2}
a.x = 5
`},stdout:"",stderr:`Type Error [E0470] in main.zu at line 3:
  bloc values are immutable

   3 | a.x = 5
     | ^^^^

Hint: Build a new bloc, or use a template for data that changes
`,status:1,stdin:"",env:{}},"bloc-too-big":{files:{"main.zu":`bloc Big { a, b, c, d, e, f, g, h, i }
let v = Big{1, 2, 3, 4, 5, 6, 7, 8, 9}
`},stdout:"",stderr:`Type Error [E0470] in main.zu at line 1:
  bloc exceeds the cache-line size limit (64 bytes)

   1 | bloc Big { a, b, c, d, e, f, g, h, i }

Hint: A bloc holds at most 64 bytes of unique fields; each name keeps one field list
`,status:1,stdin:"",env:{}},"box-basic":{files:{"main.zu":`let buf = box[16]
buf[0] = 200
buf[-1] = 7
print(buf[0], buf.len)
print(buf[15])
free(buf)
print("freed")
`},stdout:`200
16
7
freed
`,stderr:"",status:0,stdin:"",env:{}},"box-escape":{files:{"main.zu":`func make() {
    let b = box[4]
    return b
}
make()
`},stdout:"",stderr:`Runtime Error [E0460] in main.zu at line 3:
  a box cannot be returned from a function; it is freed when its scope ends

   3 |     return b

Hint: Keep the box in a local variable, or store it in a template field.
Call stack, innermost call first:
  in make(), called at line 5: make()
`,status:1,stdin:"",env:{}},"box-owned":{files:{"main.zu":`template Packet { bytes }

func make_packet() {
    let b = box[4]
    b[0] = 9
    return Packet(b)
}

let p = make_packet()
print(p.bytes[0])
`},stdout:`9
`,stderr:"",status:0,stdin:"",env:{}},"box-use-after-free":{files:{"main.zu":`let buf = box[4]
buf[0] = 1
free(buf)
print(buf[0])
`},stdout:"",stderr:`Runtime Error [E0460] in main.zu at line 4:
  box was already freed (use-after-free)

   4 | print(buf[0])
     |       ^^^^^^

Hint: Use b[i] with 0 <= i < b.len
`,status:1,stdin:"",env:{}},"control-if":{files:{"main.zu":`let hp = 42
if (hp <= 0) {
    print("down")
} else if (hp < 50) {
    print("low")
} else {
    print("ok")
}
print(not (hp == 42) or hp > 40 and hp < 50)
`},stdout:`low
true
`,stderr:"",status:0,stdin:"",env:{}},"control-loops":{files:{"main.zu":`let i = 0
while (i < 3) {
    i += 1
}
print("i = {i}")

for (let k = 0; k < 3; k++) {
    print("k = {k}")
}

for (let item in [10, 20, 30]) {
    if (item == 20) {
        continue
    }
    print(item)
}

for (let ch in "abc") {
    print(ch)
}

let fns = []
for (let n = 0; n < 3; n++) {
    append(fns, func() { return n })
}
print(fns[0](), fns[1](), fns[2]())
`},stdout:`i = 3
k = 0
k = 1
k = 2
10
30
a
b
c
0
1
2
`,stderr:"",status:0,stdin:"",env:{}},"control-range":{files:{"main.zu":`print(range(4))
print(range(2, 6))
print(range(10, 0, -3))
print(range(0, 10, 5))
`},stdout:`[0, 1, 2, 3]
[2, 3, 4, 5]
[10, 7, 4, 1]
[0, 5]
`,stderr:"",status:0,stdin:"",env:{}},"control-switch":{files:{"main.zu":`func name_of(choice: int) {
    switch (choice) {
        case 1:
            return "one"
        case 2:
            return "two"
        default:
            return "other"
    }
}
print(name_of(1), name_of(2), name_of(9))
`},stdout:`one
two
other
`,stderr:"",status:0,stdin:"",env:{}},"convert-basics":{files:{"main.zu":`let line = input("how many? ")
let n = line as int
print(n + 1)
print(n as string + "!")
print("2.5" as float * 2.0)
print(int(4.0), float(5))
print(code('A'), char(66))
`},stdout:`how many? 43
42!
5.0
4
5.0
65
B
`,stderr:"",status:0,stdin:`42
`,env:{}},"convert-else":{files:{"main.zu":`func parse(text: string) {
    if (let n = text as int) {
        print("{text} is the number {n}")
    } else {
        print("{text} is not a number")
    }
}
parse("12")
parse("twelve")

let ages = {"Ann": 30}
let age = ages["Bob"] else {
    print("no age for Bob")
    exit(0)
}
print(age)
`},stdout:`12 is the number 12
twelve is not a number
no age for Bob
`,stderr:"",status:0,stdin:"",env:{}},"convert-wrong":{files:{"main.zu":`let line = "4x"
print(line as int)
`},stdout:"",stderr:`Argument Error [E0413] in main.zu at line 2:
  int() cannot read "4x" as an integer

   2 | print(line as int)
     |       ^^^^^^^^^^^

Hint: Use a string of digits such as "42" or "-7".
`,status:1,stdin:"",env:{}},"data-basic":{files:{"main.zu":`data Vec2 { x, y }
let p = Vec2(3, 4)
p.x = 9
print(p.x, p.y)
print(shape(p))
print(type(p))
`},stdout:`9
4
Vec2
map
`,stderr:"",status:0,stdin:"",env:{}},"errors-arity":{files:{"main.zu":`func area(w: int, h: int) {
    return w * h
}
print(area(2))
`},stdout:`Type Error [E0203] in main.zu at line 4:
  area() expects 2 arguments, but got 1

   1 | func area(w: int, h: int) {
     |      ---- area is defined here with 2 parameters
...
   4 | print(area(2))
     |           ^^^ found 1

Hint: Usage: area(w, h)
`,stderr:"",status:1,stdin:"",env:{}},"errors-index":{files:{"main.zu":`func inner(n: int) {
    let xs = [1, 2, 3]
    return xs[n]
}

func outer(n: int) {
    return inner(n + 5)
}

print(outer(1))
`},stdout:"",stderr:`Index Error [E0401] in main.zu at line 3:
  Index 6 is out of bounds for list of length 3

   3 |     return xs[n]
     |            ^^^^^ index 6, valid indexes are 0 to 2

Hint: Ensure your index is between 0 and len-1
Call stack, innermost call first:
  in inner(), called at line 7: return inner(n + 5)
  in outer(), called at line 10: print(outer(1))
`,status:1,stdin:"",env:{}},"errors-many":{files:{"main.zu":`let a = 
print("ok"
let b = 1 +
func (
`},stdout:`Syntax Error [E0111] in main.zu at line 2:
  Expected ')' after arguments

   2 | print("ok"
     |      -    ^ unexpected end of line
     |      |
     |      this '(' is never closed

Syntax Error [E0111] in main.zu at line 4:
  Expected ')'

   4 | func (
     |      -^ unexpected end of line
     |      |
     |      this '(' is never closed

2 errors found.
`,stderr:"",status:1,stdin:"",env:{}},"errors-name":{files:{"main.zu":`let items = [1, 2, 3]
print(itmes)
`},stdout:`Name Error [E0301] in main.zu at line 2:
  Variable 'itmes' is not defined

   2 | print(itmes)
     |       ^^^^^ not declared anywhere

Hint: Did you mean 'items'?
`,stderr:"",status:1,stdin:"",env:{}},"errors-type":{files:{"main.zu":`let total = 10
let name = "Zue"
print(total + name)
`},stdout:`Type Error [E0201] in main.zu at line 3:
  cannot use '+' on int and string

   3 | print(total + name)
     |       ----- ^ ---- string
     |       |
     |       int

Hint: '+' joins two strings. Build text with interpolation, "{x} and {y}", or convert with x as string
`,stderr:"",status:1,stdin:"",env:{}},"func-basics":{files:{"main.zu":`func greet(name: string, greeting: string = "Hello") {
    return "{greeting}, {name}"
}
print(greet("Astra"))
print(greet("Astra", "Hi"))

let inc = func(x: int) { return x + 1 }
print(inc(41))

func nothing() { }
print(nothing())
`},stdout:`Hello, Astra
Hi, Astra
42
null
`,stderr:"",status:0,stdin:"",env:{}},"func-closure":{files:{"main.zu":`func make_counter() {
    let count = 0
    return func() {
        count += 1
        return count
    }
}
let a = make_counter()
let b = make_counter()
print(a(), a(), a())
print(b())
`},stdout:`1
2
3
1
`,stderr:"",status:0,stdin:"",env:{}},"func-defer":{files:{"main.zu":`func report() {
    defer(print("closing C"))
    defer(print("closing B"))
    print("working")
    return 1
}
print(report())
`},stdout:`working
closing B
closing C
1
`,stderr:"",status:0,stdin:"",env:{}},"func-higher":{files:{"main.zu":`let doubled = map([1, 2, 3], func(x: int) { return x * 2 })
print(doubled)
let evens = filter(range(10), func(x: int) { return x % 2 == 0 })
print(evens)
let total: int = reduce(doubled, func(acc: int, x: int) { return acc + x }, 0)
print(total)
let ops = [func(x: int) { return x + 1 }, func(x: int) { return x * 10 }]
print(ops[0](5), ops[1](5))

func apply_twice(f: function, v: int) {
    return f(f(v))
}
print(apply_twice(ops[0], 5))
`},stdout:`[2, 4, 6]
[0, 2, 4, 6, 8]
12
6
50
7
`,stderr:"",status:0,stdin:"",env:{}},"func-named-wrong":{files:{"main.zu":`func order(food: string, drink: string = "water", size: string = "medium") {
    print("{food}, {drink}, {size}")
}

order("pizza", sise: "large")
`},stdout:`Argument Error [E0125] in main.zu at line 5:
  order() has no parameter 'sise'

   5 | order("pizza", sise: "large")
     |                ^^^^ not a parameter

Hint: Did you mean 'size'? The parameters are: food, drink, size
`,stderr:"",status:1,stdin:"",env:{}},"func-named":{files:{"main.zu":`func order(food: string, drink: string = "water", size: string = "medium") {
    print("{food}, {drink}, {size}")
}

order("pizza")
order("pizza", "cola")
order("pizza", size: "large")
order("pizza", drink: "tea", size: "small")
`},stdout:`pizza, water, medium
pizza, cola, medium
pizza, water, large
pizza, tea, small
`,stderr:"",status:0,stdin:"",env:{}},"func-order-ok":{files:{"main.zu":`func first() {
    return second() + 1
}

func second() {
    return 41
}

print(first())
`},stdout:`42
`,stderr:"",status:0,stdin:"",env:{}},"func-order":{files:{"main.zu":`print(later(2))

func later(x: int) {
    return x * 2
}
`},stdout:"",stderr:`Name Error [E0301] in main.zu at line 1:
  Variable 'later' is not defined

   1 | print(later(2))
     |       ^^^^^

Hint: Declare variables with 'let' before using them
`,status:1,stdin:"",env:{}},"func-recursion":{files:{"main.zu":`func fact(n: int) {
    if (n <= 1) {
        return 1
    }
    return n * fact(n - 1)
}
print(fact(10))
print(fact(20))

func fib(n: int) {
    if (n < 2) {
        return n
    }
    return fib(n - 1) + fib(n - 2)
}
print(fib(25))
`},stdout:`3628800
2432902008176640000
75025
`,stderr:"",status:0,stdin:"",env:{}},"func-types-wrong":{files:{"main.zu":`func area(w: int, h: int) {
    return w * h
}
print(area("big", 2))
`},stdout:`Type Error [E0202] in main.zu at line 4:
  area() argument 1 must be an int, got string

   1 | func area(w: int, h: int) {
     |              --- parameter 'w' is int
...
   4 | print(area("big", 2))
     |            ^^^^^ expected int, found string

`,stderr:"",status:1,stdin:"",env:{}},"gc-cycles":{files:{"main.zu":`func make_cycle() {
    let a = [1, "a"]
    let b = [2, "b"]
    append(a, b)
    append(b, a)
    return len(a) + len(b)
}

let total = 0
for (let i = 0; i < 2000000; i++) {
    total += make_cycle()
}
print("made 2000000 cycles, total {total}")
print("still running: cycles are collected")
`},stdout:`made 2000000 cycles, total 12000000
still running: cycles are collected
`,stderr:"",status:0,stdin:"",env:{}},"gc-live":{files:{"main.zu":`let live = []
for (let i = 0; i < 300000; i++) {
    append(live, [i, i + 1, "row {i}"])
}

let churn = 0
for (let i = 0; i < 3000000; i++) {
    let tmp = [i, i + 1, i + 2, i + 3]
    churn += len(tmp)
}
print("live rows {len(live)}, churn {churn}")
print(live[299999])
`},stdout:`live rows 300000, churn 12000000
[299999, 300000, "row 299999"]
`,stderr:"",status:0,stdin:"",env:{}},"gc-stats":{files:{"main.zu":`let live = []
for (let i = 0; i < 400000; i++) {
    append(live, [i, i + 1, "row {i}"])
}
let churn = 0
for (let i = 0; i < 4000000; i++) {
    let tmp = [i, i + 1, i + 2, i + 3]
    churn += len(tmp)
}
print("live rows {len(live)}, churn {churn}")
`},stdout:`live rows 400000, churn 16000000
`,stderr:`ZUE_RT_GC_STATS,4 collections,59587313 live bytes,132 chunks,3460172 total pause ns,20242 max pause ns,73107603 mark ns,31382595 sweep ns,3444 max cycle end ns,19903 max cycle start ns,2 mark stack grows,8454144 large object bytes,28741939 longest cycle ns
ZUE_RT_GC_LOCK,43038 ns longest wait of the program thread for the mutex,in _refill,294097 ns longest hold by the program thread,in _refill,48702 ns longest hold by a collector thread,in _marker_main (after a wait)
ZUE_RT_GC_THROTTLE,0 steps slept,0 total sleep ns,0 longest sleep ns,0 of the longest pause was sleep ns
ZUE_RT_GC_CHUNKS,130 taken ready,0 made by the program thread,146 made by the helper,0 of them over a millisecond,368398 longest make ns,0 chunks made when the hint went off (0: still on)
ZUE_RT_GC_OWN_CHUNK,293751 ns longest chunk made by the program thread,253825 ns of it the mapping,39657 ns the descriptor
ZUE_RT_GC_MARKER,0,18239096 words scanned,73107603 ns marking,0 times gave work away,0 items given,4 times took work,4 times waited for work
ZUE_RT_GC_STATS,0 collections,0 live bytes,1 chunks,0 total pause ns,0 max pause ns,0 mark ns,0 sweep ns,0 max cycle end ns,0 max cycle start ns,0 mark stack grows,458752 large object bytes,0 longest cycle ns
ZUE_RT_GC_LOCK,205 ns longest wait of the program thread for the mutex,in _refill,828 ns longest hold by the program thread,in _refill,213 ns longest hold by a collector thread,in _marker_main
ZUE_RT_GC_THROTTLE,0 steps slept,0 total sleep ns,0 longest sleep ns,0 of the longest pause was sleep ns
ZUE_RT_GC_CHUNKS,0 taken ready,0 made by the program thread,0 made by the helper,0 of them over a millisecond,0 longest make ns,0 chunks made when the hint went off (0: still on)
ZUE_RT_GC_OWN_CHUNK,0 ns longest chunk made by the program thread,0 ns of it the mapping,0 ns the descriptor
ZUE_RT_GC_MARKER,0,0 words scanned,0 ns marking,0 times gave work away,0 items given,0 times took work,0 times waited for work
`,status:0,stdin:"",env:{ZUE_RT_GC_STATS:"1"}},"hello-main":{files:{"main.zu":`print("top level runs first")

func main() {
    for (let i in range(3)) {
        print("tick {i}")
    }
}
`},stdout:`top level runs first
tick 0
tick 1
tick 2
`,stderr:"",status:0,stdin:"",env:{}},"hello-name":{files:{"main.zu":`let name = "Zue"
print("Hello, {name}!")
print("2 + 3 = {2 + 3}")
print("{} and {}", "left", "right")
`},stdout:`Hello, Zue!
2 + 3 = 5
left and right
`,stderr:"",status:0,stdin:"",env:{}},hello:vn,"home-tour":{files:{"main.zu":`let names = ["Astra", "Nova", "Kit"]

func greet(name: string) {
    return "Hello, {name}!"
}

for (let n in names) {
    print(greet(n))
}
print("{len(names)} people greeted")
`},stdout:`Hello, Astra!
Hello, Nova!
Hello, Kit!
3 people greeted
`,stderr:"",status:0,stdin:"",env:{}},"io-exit":{files:{"main.zu":`print("before")
exit(3)
print("never printed")
`},stdout:`before
`,stderr:"",status:3,stdin:"",env:{}},"io-files":{files:{"main.zu":`let path = "app.cfg"

let cfg = open(path, "w")
if (cfg == null) {
    print("cannot create {path}")
    exit(1)
}
write(cfg, "mode=production\\n")
write(cfg, "threads=8\\n")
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
print("loaded {count} entries")

let again = open(path, "r")
defer(close(again))
print(len(read(again)))
print(file_exists(path))
remove_file(path)
print(file_exists(path))
`},stdout:`mode -> production
threads -> 8
loaded 2 entries
26
true
false
`,stderr:"",status:0,stdin:"",env:{}},"io-misc":{files:{"main.zu":`let t0 = clock()
let t1 = clock()
print(t1 >= t0)
print(system("echo from the shell"))
print(len(args()))
`},stdout:`true
from the shell
0
0
`,stderr:"",status:0,stdin:"",env:{}},"io-print":{files:{"main.zu":`print("one line")
print("a", "b", "c")
print("{} items, {} lines", 4, 3)
print([1, "two", 3.0, true, null])
print({"k": [1, 2]})
let x = debug(6 * 7)
print(x)
assert(x == 42)
print("assert passed")
`},stdout:`one line
a
b
c
4 items, 3 lines
[1, "two", 3.0, true, null]
{"k": [1, 2]}
value = 42
42
assert passed
`,stderr:"",status:0,stdin:"",env:{}},"lists-alias":{files:{"main.zu":`let l = []
list_append(l, 1)
append(l, 2)
print(l)
print(vec_add([1, 2], [10, 20]))
`},stdout:`[1, 2]
[11, 22]
`,stderr:"",status:0,stdin:"",env:{}},"lists-basics":{files:{"main.zu":`let l = [1, 2, 3]
l[-1] = 99
append(l, 4)
print(l, len(l))
print(remove(l, 0), l)
print(find(l, 99))
if (let i = find(l, 1000)) {
    print(i)
} else {
    print("1000 is not in the list")
}
print(slice(l, 0, 1))
print(contains(l, 4))

let a = [1, 2]
let b = a
append(b, 3)
print(a)
`},stdout:`[1, 2, 99, 4]
4
1
[2, 99, 4]
1
1000 is not in the list
[2, 99]
true
[1, 2, 3]
`,stderr:"",status:0,stdin:"",env:{}},"lists-sorting":{files:{"main.zu":`let nums = [5, 2, 9, 1, 7]
sort(nums)
print(nums)
let words = ["pear", "apple", "fig"]
sort(words)
print(words)
print(reverse(nums))

let stalin = [1, 3, 2, 5, 4, 8]
ssort(stalin)
print(stalin)

srand(1)
let deck = range(1, 11)
shuffle(deck)
print(len(deck))
sort(deck)
print(deck)
let secure = range(1, 6)
tshuffle(secure)
print(len(secure))
`},stdout:`[1, 2, 5, 7, 9]
["apple", "fig", "pear"]
[9, 7, 5, 2, 1]
[1, 3, 5, 8]
10
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
5
`,stderr:"",status:0,stdin:"",env:{}},"maps-basics":{files:{"main.zu":`let player = {"name": "Astra", "hp": 100}
print(player["name"], player.hp)
map_set(player, "hp", 125)
player.level = 3
print(map_get(player, "hp"), map_get(player, "nope", 0))
print(map_has(player, "level"), map_has(player, "gold"))
print(map_keys(player))
print(map_values(player))
for (let pair in map_items(player)) {
    print("{pair[0]} -> {pair[1]}")
}
print(map_delete(player, "level"), map_delete(player, "level"))
print(len(player))
`},stdout:`Astra
100
125
0
true
false
["name", "hp", "level"]
["Astra", 125, 3]
name -> Astra
hp -> 125
level -> 3
true
false
2
`,stderr:"",status:0,stdin:"",env:{}},"math-basics":{files:{"main.zu":`print(abs(-10), min(10, 5), max(10, 5))
print(min([3, 1, 2]), max([3, 1, 2]))
print(sum([1, 2, 3]), mean([1, 2, 4]))
print(gcd(-12, 18), lcm(4, 6), isqrt(17))
print(clamp(15, 0, 10), sign(-50))
print(sum([1.0, 1e100, 1.0, -1e100]))
`},stdout:`10
5
10
1
3
6
2.3333333333333335
6
12
4
10
-1
2.0
`,stderr:"",status:0,stdin:"",env:{}},"math-dice":{files:{"main.zu":`func roll_dice(num_rolls: int) {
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
`},stdout:`total 28
average 2.8
min 1, max 5
`,stderr:"",status:0,stdin:"",env:{}},"math-domain":{files:{"main.zu":`print(sqrt(16))
print(sqrt(-1))
`},stdout:`4.0
`,stderr:`Argument Error [E0412] in main.zu at line 2:
  sqrt() argument must not be negative

   2 | print(sqrt(-1))
     |       ^^^^^^^^

Hint: Check the argument before calling.
`,status:1,stdin:"",env:{}},"math-powers":{files:{"main.zu":`print(pow(2, 3))
print(pow(2.0, 0.5))
print(sqrt(16), sqrt(2))
print(cbrt(27))
print(exp(1))
print(ln(10), log10(100))
`},stdout:`8
1.4142135623730951
4.0
1.4142135623730951
3.0
2.718281828459045
2.302585092994046
2.0
`,stderr:"",status:0,stdin:"",env:{}},"math-random":{files:{"main.zu":`srand(7)
print(rand(1, 100))
print(rand(1, 100))
srand(7)
print(rand(1, 100))
let r = rand()
print(r >= 0.0 and r < 1.0)
let t = trand(1, 6)
print(t >= 1 and t <= 6)
`},stdout:`17
100
17
true
true
`,stderr:"",status:0,stdin:"",env:{}},"math-rounding":{files:{"main.zu":`print(floor(5.9), ceil(5.1), trunc(5.9), trunc(-5.9))
print(round(5.5), round(-5.5))
print(round(3.14159, 3))
print(fract(-5.9))
print(-7 % 3, mod(-7, 3))
print(floor_div(-7, 3), divmod(-7, 3))
print(mod(5.5, 2.0))
`},stdout:`5
6
5
-5
6
-6
3.142
-0.9000000000000004
-1
2
-3
[-3, 2]
1.5
`,stderr:"",status:0,stdin:"",env:{}},"math-trig":{files:{"main.zu":`print(sin(0.0), cos(0.0), tan(0.0))
print(atan2(10, 10))
print(deg_to_rad(180))
print(rad_to_deg(3.14159265358979))
print(lerp(0, 100, 0.5))
print(sinh(0.0), cosh(0.0), tanh(0.0))
print(asin(1.0), acos(1.0), atan(1.0))
`},stdout:`0.0
1.0
0.0
0.7853981633974483
3.141592653589793
179.99999999999983
50.0
0.0
1.0
0.0
1.5707963267948966
0.0
0.7853981633974483
`,stderr:"",status:0,stdin:"",env:{}},"math-vectors":{files:{"main.zu":`let d = dense_list(3, 1.5)
print(d)
print(type(d), len(d))
print([1, 2] + [3, 4])
print(vec_mul([1, 2], [3, 4]))
print(vec_sub([5, 5], [1, 2]), vec_div([8, 9], [2, 3]))
print(mat_mul([[1, 2], [3, 4]], [[5, 6], [7, 8]]))
let a = dense_list(2, 2.0)
let b = dense_list(2, 4.0)
vec_mul_inline(a, b)
print(a)
`},stdout:`d[1.5, 1.5, 1.5]
list
3
[4, 6]
[3, 8]
[4, 3]
[4, 3]
[[19, 22], [43, 50]]
d[8.0, 8.0]
`,stderr:"",status:0,stdin:"",env:{}},"memory-limits":{files:{"main.zu":`func down(n: int) {
    return down(n + 1)
}
down(0)
`},stdout:"",stderr:`Runtime Error [E0440] in main.zu at line 2:
  stack overflow: recursion is too deep

   2 |     return down(n + 1)
     |            ^^^^^^^^^^^

Hint: Zue allows 100000 nested calls. Check for a recursion that never stops.
Call stack, innermost call first:
  in a function, called at line 0
  in down(), called at line 2: return down(n + 1)
  in down(), called at line 2: return down(n + 1)
  in down(), called at line 2: return down(n + 1)
  in down(), called at line 2: return down(n + 1)
  in down(), called at line 2: return down(n + 1)
  ... 99992 more calls ...
  in down(), called at line 2: return down(n + 1)
  in down(), called at line 2: return down(n + 1)
  in down(), called at line 4: down(0)
`,status:1,stdin:"",env:{}},"memory-sharing":{files:{"main.zu":`let a = [1, 2]
let b = a
append(b, 3)
print(a)
let n = 5
let m = n
m += 1
print(n, m)
template Box1 { v }
let t = Box1(1)
let u = t
u.v = 2
print(t.v)
`},stdout:`[1, 2, 3]
5
6
2
`,stderr:"",status:0,stdin:"",env:{}},"modules-demo":{files:{"counter.zu":`let n = 0
export func bump() {
    n += 1
    return n
}
`,"geometry.zu":`export const PI_ISH = 3.14
export func area(w: int, h: int) {
    return w * h
}
func secret() {
    return 42
}
`,"main.zu":`use "geometry.zu"
use { bump } from "counter.zu"

print(area(3, 4))
print(PI_ISH)
print(bump(), bump(), bump())
`},stdout:`12
3.14
1
2
3
`,stderr:"",status:0,stdin:"",env:{}},"modules-private":{files:{"geometry.zu":`export const PI_ISH = 3.14
export func area(w: int, h: int) {
    return w * h
}
func secret() {
    return 42
}
`,"main.zu":`use "geometry.zu"

print(area(2, 5))
print(secret())
`},stdout:`10
`,stderr:`Name Error [E0301] in main.zu at line 4:
  Variable 'secret' is not defined

   4 | print(secret())
     |       ^^^^^^

Hint: Declare variables with 'let' before using them
`,status:1,stdin:"",env:{}},"numbers-float":{files:{"main.zu":`print(1.0)
print(100.0 / 3)
print(1234567.0)
print(fixed(29814127.78, 2))
print(to_string(0.1 + 0.2, 17))
print(1 == 1.0)
print(1 + 1.5)
`},stdout:`1.0
33.333333333333336
1234567.0
29814127.78
0.30000000000000004
true
2.5
`,stderr:"",status:0,stdin:"",env:{}},numbers:bn,overflow:gn,"strings-banner":{files:{"main.zu":`func format_title(text: string) {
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
`},stdout:`==================
| WELCOME TO ZUE |
==================
apples, bread, milk
This is a **** good example
`,stderr:"",status:0,stdin:"",env:{}},"strings-basic":{files:{"main.zu":`let hp = 125
print("next hp = {hp + 1}")
print("slot = {[3, 7, 9][1]}")
print("length of abc = {len("abc")}")
print("tab:\\there, quote: \\", brace: \\{")
print("Zue"[0])
print("Zue"[-1])
print(type("Zue"[0]))
print("multi
line")
`},stdout:`next hp = 126
slot = 7
length of abc = 3
tab:	here, quote: ", brace: {
Z
e
char
multi
line
`,stderr:"",status:0,stdin:"",env:{}},"strings-edit":{files:{"main.zu":`print(concat("He", "llo"))
print(to_upper("abc"), to_lower("ABC"))
print("[" + trim("  hi  ") + "]")
print("[" + trim_left("  hi  ") + "]")
print("[" + trim_right("  hi  ") + "]")
print(replace("foobar", "o", "a"))
print(repeat("Na", 3))
print(pad_left("7", 3, "0"))
print(pad_right("Ok", 5, "."))
print(split("a,b,c", ","))
print(join(["a", "b", "c"], "-"))
print(to_string(12) + "!")
print("12" as int + 1)
print("2.5" as float * 2.0)
`},stdout:`Hello
ABC
abc
[hi]
[hi  ]
[  hi]
faabar
NaNaNa
007
Ok...
["a", "b", "c"]
a-b-c
12!
13
5.0
`,stderr:"",status:0,stdin:"",env:{}},"strings-immutable":{files:{"main.zu":`let s = "Zue"
s[0] = "z"
`},stdout:"",stderr:`Type Error in main.zu at line 2:
  Cannot assign through this target

   2 | s[0] = "z"
     | ^^^^

Hint: Use integer indices for lists, or string keys for maps and templates
`,status:1,stdin:"",env:{}},"strings-inspect":{files:{"main.zu":`print(len("héllo"))
print(str_len("abc"), is_empty(""), is_empty("x"))
print(is_digit("123"), is_digit("1a"))
print(is_alpha("abc"), is_alnum("a1"), is_space("  "))
print(char_at("ABC", 1))
print(substring("Hello", 0, 2))
print(slice("Hello", 1, 3))
`},stdout:`6
3
true
false
true
false
true
true
true
B
He
ell
`,stderr:"",status:0,stdin:"",env:{}},"strings-search":{files:{"main.zu":`print(contains("Team", "ea"))
print(index_of("banana", "nan"))
print(index_of("banana", "an", 2))
print(index_of_any("a, b", ", "))
print(skip_chars("  x", " "))
print(last_index_of("banana", "a"))
print(starts_with("file.txt", "file"))
print(ends_with("file.txt", ".txt"))
`},stdout:`true
2
3
1
2
5
true
true
`,stderr:"",status:0,stdin:"",env:{}},"strings-slices":{files:{"main.zu":`let s = "bug"
print(s[0:2])
print(s[1:2])
print(s[:1])
print(s[1:])
print(s[:])
print([10, 20, 30, 40][1:2])
let l = [1, 2, 3, 4, 5]
print(l[len(l) - 2:])
print(reverse(s))
`},stdout:`bug
ug
bu
ug
bug
[20, 30]
[4, 5]
gub
`,stderr:"",status:0,stdin:"",env:{}},"strings-validator":{files:{"main.zu":`func validate_username(username: string) {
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
`},stdout:`username valid: john123
Error: username too short (min 3 characters)
Error: username cannot start with a number
`,stderr:"",status:0,stdin:"",env:{}},"template-basic":{files:{"main.zu":`template Player { name, hp, pos }
let hero = Player("Astra", 100, [0, 0])
hero.hp = 80
print(hero.hp)
print(shape(hero), type(hero))

let alias = hero
alias.hp = 10
print(hero.hp)

template Typed { name: string, hp: int }
let t = Typed("Nova", 7)
t.hp = 8
print(t.name, t.hp)
`},stdout:`80
Player
template
10
Nova
8
`,stderr:"",status:0,stdin:"",env:{}},"template-wrong-field":{files:{"main.zu":`template Player { name, hp }
let hero = Player("Astra", 100)
print(hero.z)
`},stdout:"",stderr:`Name Error [E0402] in main.zu at line 3:
  Template field 'z' does not exist

   3 | print(hero.z)
     |       ^^^^^^

Hint: Access only declared fields for this template
`,status:1,stdin:"",env:{}},"template-wrong-type":{files:{"main.zu":`template Player { name: string, hp: int }
let hero = Player("Astra", "lots")
`},stdout:`Type Error [E0210] in main.zu at line 2:
  Template 'Player' field 'hp' must be an int, got string

   1 | template Player { name: string, hp: int }
     |                                 -- field 'hp' of Player is int
   2 | let hero = Player("Astra", "lots")
     |                            ^^^^^^ expected int, found string

`,stderr:"",status:1,stdin:"",env:{}},"threads-basic":{files:{"main.zu":`func worker(id: int, results: channel) {
    send(results, id * id)
}
let results = channel(4)
for (let i = 1; i <= 4; i++) {
    spawn(worker, i, results)
}
let sum = 0
for (let i = 0; i < 4; i++) {
    let v: int = recv(results)
    sum += v
}
print(sum)
`},stdout:`30
`,stderr:"",status:0,stdin:"",env:{}},"threads-close":{files:{"main.zu":`let ch = channel(3)
send(ch, "a")
send(ch, "b")
channel_close(ch)
print(recv(ch))
print(recv(ch))
print("values stored before the close can still be received")
`},stdout:`a
b
values stored before the close can still be received
`,stderr:"",status:0,stdin:"",env:{}},"threads-deadlock":{files:{"main.zu":`let ch = channel()
print("about to wait for a value nobody sends")
recv(ch)
`},stdout:`about to wait for a value nobody sends
`,stderr:`Runtime Error [E0452] in main.zu at line 3:
  deadlock: every blue thread is waiting for another

   3 | recv(ch)
     | ^^^^^^^^

Hint: A thread waits in wait, send or recv, and nothing is left that could wake it.
`,status:1,stdin:"",env:{}},"threads-many":{files:{"main.zu":`func tiny(n: int) {
    return n * 2
}
let handles = []
for (let i = 0; i < 20000; i++) {
    append(handles, spawn(tiny, i))
}
let total = 0
for (let h in handles) {
    let r: int = wait(h)
    total += r
}
print("20000 threads, total {total}")
`},stdout:`20000 threads, total 399980000
`,stderr:"",status:0,stdin:"",env:{}},"threads-pipeline":{files:{"main.zu":`func producer(out: channel) {
    for (let i = 1; i <= 5; i++) {
        send(out, i)
    }
}

func squarer(inp: channel, out: channel) {
    for (let i = 0; i < 5; i++) {
        let v: int = recv(inp)
        send(out, v * v)
    }
}

let raw = channel(2)
let squared = channel(2)
spawn(producer, raw)
spawn(squarer, raw, squared)

let total = 0
for (let i = 0; i < 5; i++) {
    let v: int = recv(squared)
    print("got {v}")
    total += v
}
print("sum of squares = {total}")
`},stdout:`got 1
got 4
got 9
got 16
got 25
sum of squares = 55
`,stderr:"",status:0,stdin:"",env:{}},"threads-recv-closed":{files:{"main.zu":`let ch = channel(1)
channel_close(ch)
recv(ch)
`},stdout:"",stderr:`Runtime Error [E0452] in main.zu at line 3:
  receive from a closed channel with no values left

   3 | recv(ch)
     | ^^^^^^^^

Hint: Send a value before closing, or stop receiving.
`,status:1,stdin:"",env:{}},"threads-rendezvous":{files:{"main.zu":`let ch = channel()

func ping(c: channel) {
    send(c, "ping")
    print("ping handed over")
}

spawn(ping, ch)
print("waiting")
print(recv(ch))
yield()
`},stdout:`waiting
ping handed over
ping
`,stderr:"",status:0,stdin:"",env:{}},"threads-wait":{files:{"main.zu":`func add(a: int, b: int) {
    return a + b
}
let t = spawn(add, 20, 22)
print(type(t))
print(wait(t))
`},stdout:`thread
42
`,stderr:"",status:0,stdin:"",env:{}},"threads-yield":{files:{"main.zu":`func chatter(name: string, times: int) {
    for (let i = 0; i < times; i++) {
        print("{name} {i}")
        yield()
    }
}
let a = spawn(chatter, "red", 3)
let b = spawn(chatter, "blue", 3)
wait(a)
wait(b)
print("both done")
`},stdout:`red 0
blue 0
red 1
blue 1
red 2
blue 2
both done
`,stderr:"",status:0,stdin:"",env:{}},"types-annotated":{files:{"main.zu":`let xs: list<float> = [1, 2]
print(xs)

func total(v: list<int>, n: int = 0) {
    return sum(v) + n
}
print(total([1, 2, 3], 10))

template Bag { items: list<int> }
let b = Bag([4, 5])
print(b.items)
`},stdout:`[1.0, 2.0]
16
[4, 5]
`,stderr:"",status:0,stdin:"",env:{}},"types-check":{files:{"main.zu":`let x = 10
x = "ten"
`},stdout:`Type Error [E0204] in main.zu at line 2:
  cannot assign string to 'x', which is int

   1 | let x = 10
     |         -- 'x' became int here
   2 | x = "ten"
     | -   ^^^^^ this is string
     | |
     | 'x' is int

Hint: A variable keeps the type of its first value. Use another variable for the new value
`,stderr:"",status:1,stdin:"",env:{}},"types-mixed":{files:{"main.zu":`let n = 16
print(sqrt(16))
print(sqrt(n))
`},stdout:`Type Error [E0202] in main.zu at line 3:
  sqrt() argument 1 must be a float, got int

   3 | print(sqrt(n))
     |       ---- ^ expected float, found int
     |       |
     |       argument 1 of sqrt()

Hint: An int never becomes a float by itself: convert it with float(x)
`,stderr:"",status:1,stdin:"",env:{}},"types-strict":{files:{"main.zu":`let person = ["Ann", 30]
print(person[1] + 1)
`},stdout:`Type Error [E0208] in main.zu at line 2:
  strict mode: the type of the left operand of '+' is not known. Give it a type, for example let x: int = ...

   2 | print(person[1] + 1)
     |       ^^^^^^^^^ type not known

`,stderr:"",status:1,stdin:"",env:{}},"types-tour":{files:{"main.zu":`print(type(42))
print(type(1.5))
print(type('c'))
print(type("text"))
print(type(true))
print(type(null))
print(type([1, 2]))
print(type({"k": 1}))
print(type(func(x: int) { return x }))
print(type(len))
`},stdout:`int
float
char
string
boolean
null
list
map
function
native_function
`,stderr:"",status:0,stdin:"",env:{}},"unsafe-address-of":{files:{"main.zu":`let score = 5

unsafe {
    let p = address_of(score)
    let current: int = load(p)
    store(p, current + 10)
}

print(score)
`},stdout:`15
`,stderr:"",status:0,stdin:"",env:{}},"unsafe-aliases":{files:{"main.zu":`unsafe {
    let buf = alloc(2)
    defer(buf)
    store(buf, 7)
    store(ptr_add(buf, 1), 8)
    print(deref(buf))
    print(deref(ptr_add(buf, 1)))
}
`},stdout:`7
8
`,stderr:"",status:0,stdin:"",env:{}},"unsafe-basic":{files:{"main.zu":`unsafe {
    let buf = alloc(3)
    defer(buf)

    store(buf, 10)
    store(ptr_offset(buf, 1), 20)
    store(ptr_offset(buf, 2), 30)

    print(load(buf))
    print(load(ptr_offset(buf, 1)))
    print(load(ptr_offset(buf, 2)))
}
`},stdout:`10
20
30
`,stderr:"",status:0,stdin:"",env:{}},"unsafe-grid":{files:{"main.zu":`unsafe {
    let width = 3
    let height = 3
    let grid = alloc(width * height)
    defer(grid)

    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            store(ptr_offset(grid, y * width + x), x + y)
        }
    }

    for (let y = 0; y < height; y++) {
        let row = []
        for (let x = 0; x < width; x++) {
            append(row, load(ptr_offset(grid, y * width + x)))
        }
        print(row)
    }
}
`},stdout:`[0, 1, 2]
[1, 2, 3]
[2, 3, 4]
`,stderr:"",status:0,stdin:"",env:{}},"unsafe-r1":{files:{"main.zu":`unsafe {
    let buf = alloc(1)
    defer(buf)
    let bad = address_of(buf)
}
`},stdout:"",stderr:`Runtime Error [E0460] in main.zu at line 4:
  cannot take address_of() of a pointer value

   4 |     let bad = address_of(buf)
     |               ^^^^^^^^^^^^^^^

Hint: address_of() only works on normal values. If you already have a pointer, use it directly.
`,status:1,stdin:"",env:{}},"unsafe-r10":{files:{"main.zu":`unsafe {
    let buf = alloc(4)
    store(buf, 1)
}
`},stdout:"",stderr:`Runtime Error [E0460] in main.zu at line 2:
  1 alloc() call(s) in this unsafe block were never freed; the first is at line 2

   2 |     let buf = alloc(4)

Hint: Every alloc() needs a free(ptr) or defer(ptr) before its block ends. Write defer(ptr) right after alloc().
`,status:1,stdin:"",env:{}},"unsafe-r2":{files:{"main.zu":`func f() {
    let outer = null
    unsafe {
        let buf = alloc(1)
        defer(buf)
        outer = buf
    }
}
f()
`},stdout:"",stderr:`Runtime Error [E0460] in main.zu at line 6:
  pointer cannot escape the current unsafe block

   6 |         outer = buf
     |                 ^^^

Hint: Pointers must stay inside the current unsafe block. Copy the pointed-to value out instead.
Call stack, innermost call first:
  in f(), called at line 9: f()
`,status:1,stdin:"",env:{}},"unsafe-r3":{files:{"main.zu":`unsafe {
    let buf = alloc(1)
    defer(buf)
    let bad = ptr_offset(buf, 1)
}
`},stdout:"",stderr:`Runtime Error [E0460] in main.zu at line 4:
  ptr_add() moved outside the allocation bounds

   4 |     let bad = ptr_offset(buf, 1)
     |               ^^^^^^^^^^^^^^^^^^

Hint: That pointer step moved past the allocated buffer. Keep ptr_add() within the allocated slot range.
`,status:1,stdin:"",env:{}},"unsafe-r4":{files:{"main.zu":`unsafe {
    let buf = alloc(1)
    free(buf)
    load(buf)
}
`},stdout:"",stderr:`Runtime Error [E0460] in main.zu at line 4:
  pointer was freed or freed twice

   4 |     load(buf)
     |     ^^^^^^^^^

Hint: That pointer is no longer valid. Prefer defer(ptr) so cleanup happens once at block exit.
`,status:1,stdin:"",env:{}},"unsafe-r5":{files:{"main.zu":`unsafe {
    let bad = address_of(1 + 2)
}
`},stdout:"",stderr:`Runtime Error [E0460] in main.zu at line 2:
  address_of() only works on named values

   2 |     let bad = address_of(1 + 2)
     |               ^^^^^^^^^^^^^^^^^

Hint: address_of() needs a variable name such as address_of(x), not a temporary expression.
`,status:1,stdin:"",env:{}},"unsafe-r6":{files:{"main.zu":`unsafe {
    unsafe {
    }
}
`},stdout:`Syntax Error [E0460] in main.zu at line 2:
  unsafe blocks cannot be nested: the enclosing unsafe block already allows unsafe operations

   2 |     unsafe {

`,stderr:"",status:1,stdin:"",env:{}},"unsafe-r7":{files:{"main.zu":`unsafe {
    let buf = alloc(0)
}
`},stdout:"",stderr:`Runtime Error [E0460] in main.zu at line 2:
  alloc() size must be a positive integer

   2 |     let buf = alloc(0)
     |               ^^^^^^^^

Hint: alloc() needs a positive whole-number slot count, for example alloc(4).
`,status:1,stdin:"",env:{}},"unsafe-r8":{files:{"main.zu":`unsafe {
    let left = alloc(1)
    let right = alloc(1)
    defer(left)
    defer(right)
    let bad = left < right
}
`},stdout:"",stderr:`Runtime Error [E0460] in main.zu at line 6:
  ordered pointer comparisons need the same base allocation

   6 |     let bad = left < right
     |               ---- ^ -----

Hint: Only compare pointers with <, >, <=, or >= when they come from the same allocation.
`,status:1,stdin:"",env:{}},"unsafe-r9":{files:{"main.zu":`unsafe {
    let buf = alloc(1)
    defer(buf)
    let bad = float(buf)
}
`},stdout:`Type Error [E0202] in main.zu at line 4:
  float() cannot be called with (pointer); use (int) or (float) or (string)

   4 |     let bad = float(buf)
     |               -----^^^^^ no form takes (pointer)
     |               |
     |               float

`,stderr:"",status:1,stdin:"",env:{}},"unsafe-template":{files:{"main.zu":`template Player { name: string, hp: int }

unsafe {
    let p = alloc(Player("Astra", 100))
    defer(p)
    p.hp = p.hp - 20
    print(p.hp)
}
`},stdout:`80
`,stderr:"",status:0,stdin:"",env:{}}};function en(o){const e=_n[o];if(!e)throw new Error(`There is no recorded example "${o}". Add examples/${o}.zu and run npm run record.`);return e}const W=o=>o.replace(/\n$/,"");function wn(o,e){const r=Object.keys(o),u=Object.keys(e);return r.length===u.length&&r.every(i=>W(o[i])===W(e[i]))}async function yn(o,e){const r=en(o);return wn(r.files,e)?{stdout:r.stdout,stderr:r.stderr,status:r.status,source:"recorded"}:{stdout:"",stderr:"",status:null,source:"needs-server"}}var zn=f('<div class="ed svelte-1ctqrjb"><pre class="nums svelte-1ctqrjb" aria-hidden="true"> </pre> <div class="stack svelte-1ctqrjb"><pre class="back svelte-1ctqrjb" aria-hidden="true"></pre> <textarea spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off" class="svelte-1ctqrjb"></textarea></div></div>');function xn(o,e){J(e,!0);let r=q(e,"value",15),u=q(e,"label",3,"Zue source"),i=S(void 0);const m=Y(()=>r().split(`
`).length),k=Y(()=>cn(r())+`
`);function h(a){t(i).scrollTop=a.target.scrollTop,t(i).scrollLeft=a.target.scrollLeft}function g(a){if(a.key==="Tab"){a.preventDefault();const p=a.target,H=p.selectionStart;r(r().slice(0,H)+"    "+r().slice(p.selectionEnd)),queueMicrotask(()=>p.setSelectionRange(H+4,H+4))}}var _=zn(),w=x(_),U=C(w,!0),Z=v(w,2),E=x(Z);pn(E,()=>t(k),!0),b(E),hn(E,a=>R(i,a),()=>t(i));var y=v(E,2);ln(y),b(Z),b(_),z((a,p)=>{fn(_,`--rows: ${a??""}`),T(U,p),nn(y,"aria-label",u())},[()=>Math.min(Math.max(t(m),3),26),()=>Array.from({length:t(m)},(a,p)=>p+1).join(`
`)]),sn("scroll",y,h),M("keydown",y,g),mn(y,r),d(o,_),Q()}$(["keydown"]);var kn=f('<span class="src svelte-fe92n4"> </span>'),En=f(`<span class="dim svelte-fe92n4">running...</span>
`,1),Hn=f(`<span class="dim svelte-fe92n4">press RUN</span>
`,1),Tn=f(`<span class="warn svelte-fe92n4">You changed the code. Running changed code needs the run server, which is not connected yet.
The original code runs from its recorded output. Use RESET to get it back.</span>
`,1),An=f('<span class="err svelte-fe92n4"> </span>'),Rn=f(`<!><!><span> </span>
`,1),Cn=f(`<div class="term svelte-fe92n4" role="region" aria-label="Program output" aria-live="polite"><div class="title svelte-fe92n4"><span class="dots svelte-fe92n4" aria-hidden="true"><i class="svelte-fe92n4"></i><i class="svelte-fe92n4"></i><i class="svelte-fe92n4"></i></span> <span>terminal</span> <!></div> <pre class="screen svelte-fe92n4"><span class="cmd svelte-fe92n4"> </span>
<!></pre></div>`);function qn(o,e){J(e,!0);let r=q(e,"command",3,"zue run main.zu"),u=q(e,"result",3,null),i=q(e,"running",3,!1);const m={recorded:"recorded run",live:"live run","needs-server":"not run"};var k=Cn(),h=x(k),g=v(x(h),4);{var _=s=>{var c=kn(),A=C(c,!0);z(()=>T(A,m[u().source])),d(s,c)};P(g,s=>{u()&&s(_)})}b(h);var w=v(h,2),U=x(w),Z=C(U),E=v(U,2);{var y=s=>{var c=En();L(),d(s,c)},a=s=>{var c=Hn();L(),d(s,c)},p=s=>{var c=Tn();L(),d(s,c)},H=s=>{var c=Rn(),A=on(c);{var O=n=>{var l=an();z(()=>T(l,u().stdout)),d(n,l)};P(A,n=>{u().stdout&&n(O)})}var G=v(A);{var V=n=>{var l=An(),j=C(l,!0);z(()=>T(j,u().stderr)),d(n,l)};P(G,n=>{u().stderr&&n(V)})}var N=v(G);let K;var D=C(N);L(),z(()=>{K=tn(N,1,"status svelte-fe92n4",null,K,{bad:u().status!==0}),T(D,`exit status ${u().status??"?"??""}`)}),d(s,c)};P(E,s=>{i()?s(y):u()?u().source==="needs-server"?s(p,2):s(H,-1):s(a,1)})}b(w),b(k),z(()=>T(Z,`$ ${r()??""}`)),d(o,k),Q()}var Un=f('<button type="button" role="tab"> </button>'),Zn=f('<div class="tabs svelte-9x9ei2" role="tablist"></div>'),Nn=f('<span class="file svelte-9x9ei2"> </span>'),Pn=f('<button type="button" class="mini svelte-9x9ei2">reset</button>'),jn=f('<section class="ex svelte-9x9ei2"><div class="bar svelte-9x9ei2"><!> <div class="actions svelte-9x9ei2"><!> <button type="button" class="mini go svelte-9x9ei2">run</button></div></div> <div class="editor svelte-9x9ei2"><!></div> <!></section>');function Fn(o,e){J(e,!0);let r=q(e,"title",3,""),u=q(e,"shown",3,!1);const i=en(e.id),m=Object.keys(i.files),k=()=>Object.fromEntries(m.map(n=>[n,W(i.files[n])]));let h=S(F(k())),g=S(F(m[0])),_=S(F(u()?{stdout:i.stdout,stderr:i.stderr,status:i.status,source:"recorded"}:null)),w=S(!1);const U=`${Object.entries(i.env??{}).map(([n,l])=>`${n}=${l} `).join("")}zue run main.zu`,Z=Y(()=>m.some(n=>t(h)[n]!==W(i.files[n])));async function E(){R(w,!0),R(_,await yn(e.id,t(h)),!0),R(w,!1)}function y(){R(h,k(),!0),R(_,null)}var a=jn(),p=x(a),H=x(p);{var s=n=>{var l=Zn();un(l,21,()=>m,dn,(j,I)=>{var B=Un();let X;var rn=C(B,!0);z(()=>{nn(B,"aria-selected",t(g)===t(I)),X=tn(B,1,"svelte-9x9ei2",null,X,{on:t(g)===t(I)}),T(rn,t(I))}),M("click",B,()=>R(g,t(I),!0)),d(j,B)}),b(l),d(n,l)},c=n=>{var l=Nn(),j=C(l,!0);z(()=>T(j,r()||m[0])),d(n,l)};P(H,n=>{m.length>1?n(s):n(c,-1)})}var A=v(H,2),O=x(A);{var G=n=>{var l=Pn();M("click",l,y),d(n,l)};P(O,n=>{t(Z)&&n(G)})}var V=v(O,2);b(A),b(p);var N=v(p,2),K=x(N);xn(K,{get label(){return t(g)},get value(){return t(h)[t(g)]},set value(n){t(h)[t(g)]=n}}),b(N);var D=v(N,2);qn(D,{get command(){return U},get result(){return t(_)},get running(){return t(w)}}),b(a),z(()=>V.disabled=t(w)),M("click",V,E),d(o,a),Q()}$(["click"]);export{Fn as E,_n as e};
