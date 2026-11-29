# 配列の操作

練習問題 `components/searchApp.tsx` の解答例と、配列メソッドの使い方をまとめたものです。

## 練習問題の解答例

### 基本: 完全一致(前後の空白は無視)

```ts
function searchCharacter(characters: string[], keyword: string): boolean {
    return characters.includes(keyword.trim())
}
```

つまずきやすい点:

- `trim()` を忘れると、`"  グーフィー  "` が見つからない
- 関数の外の配列ではなく、引数の `characters` を使う
- `filter((keyword) => keyword === keyword)` は、要素を自分自身と比べるので何も絞り込まない。コールバックの引数には `name` のような別の名前を付ける

### 追加問題 1: 名前の一部でも見つける

```ts
function searchCharacter(characters: string[], keyword: string): boolean {
    const word = keyword.trim()
    // "".includes の結果は常に true になるので、空欄は先に除く
    if (!word) return false
    return characters.some((name) => name.includes(word))
}
```

### 追加問題 2: 一致した名前をすべて返す

```ts
function searchCharacters(characters: string[], keyword: string): string[] {
    const word = keyword.trim()
    if (!word) return []
    return characters.filter((name) => name.includes(word))
}
```

UI 側は、結果を `useState<string[] | null>(null)` で持ち、`map` で表示します。

```tsx
{found !== null && (found.length > 0
    ? <ul>{found.map((name) => <li key={name}>{name}</li>)}</ul>
    : <p>見つかりません</p>)}
```

## メソッドごとの使用例

以下の例では、この配列を使います。

<!-- data -->
```ts
const names = ["ミッキー", "ミニー", "ドナルド"]
const users = [
    { id: 1, name: "ミッキー", age: 30 },
    { id: 2, name: "ミニー", age: 25 },
    { id: 3, name: "ドナルド", age: 20 },
]
```

### 早見表

| やりたいこと | メソッド | 返る値 |
| --- | --- | --- |
| 値があるか調べる | `includes` | `boolean` |
| 値の位置を調べる | `indexOf` | 番号(なければ `-1`) |
| 条件に合う 1 件を取る | `find` | 要素(なければ `undefined`) |
| 条件に合う位置を調べる | `findIndex` | 番号(なければ `-1`) |
| 条件に合うものを全部取る | `filter` | 配列 |
| 1 つでも合うか | `some` | `boolean` |
| すべて合うか | `every` | `boolean` |
| 各要素を変換する | `map` | 同じ長さの配列 |
| 1 つの値にまとめる | `reduce` | 自由 |
| 並べ替える | `toSorted` | 新しい配列 |
| 文字列につなげる | `join` | 文字列 |

### [includes](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/includes)

```ts
names.includes("ミニー") // → true
names.includes("ミニ") // → false
```

### [indexOf](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf)

```ts
names.indexOf("ミニー") // → 1
names.indexOf("プルート") // → -1
```

### [find](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/find)

```ts
users.find((user) => user.id === 2) // → {"id":2,"name":"ミニー","age":25}
users.find((user) => user.id === 9) // → undefined
```

### [findIndex](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/findIndex)

```ts
users.findIndex((user) => user.name === "ドナルド") // → 2
```

### [filter](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)

```ts
names.filter((name) => name.startsWith("ミ")) // → ["ミッキー","ミニー"]
users.filter((user) => user.age >= 25).length // → 2
```

React では、削除に使います。

```tsx
setUsers((prev) => prev.filter((user) => user.id !== id))
```

### [some](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/some) / [every](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/every)

```ts
users.some((user) => user.age < 25) // → true
users.every((user) => user.age < 25) // → false
```

### [map](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/map)

```ts
users.map((user) => user.name) // → ["ミッキー","ミニー","ドナルド"]
```

React では、一覧の表示と、1 件の更新に使います。

```tsx
<ul>{users.map((user) => <li key={user.id}>{user.name}</li>)}</ul>

setUsers((prev) => prev.map((user) => (user.id === id ? { ...user, age: user.age + 1 } : user)))
```

### [reduce](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)

```ts
users.reduce((total, user) => total + user.age, 0) // → 75
```

### [toSorted](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)

```ts
users.toSorted((a, b) => a.age - b.age).map((user) => user.age) // → [20,25,30]
users.map((user) => user.age) // → [30,25,20]
```

`sort` は元の配列を書き換えます。state には `toSorted` を使います。

### [join](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/join)

```ts
names.join("、") // → "ミッキー、ミニー、ドナルド"
```

### 追加する(スプレッド構文)

`push` は元の配列を書き換えるので、state の更新では新しい配列を作ります。

```ts
[...names, "プルート"] // → ["ミッキー","ミニー","ドナルド","プルート"]
names.length // → 3
```
