# lesson: React 学習用ディレクトリ

`npm run dev` で表示されるのは `lesson/App.tsx` です(`src/main.tsx` が読み込みます)。

## 構成

- `lesson/App.tsx`: 入口。表示したいコンポーネントを並べる
- `lesson/components/`: 学習用コンポーネント
- `src/` のそれ以外(`App.tsx`、`components/`、`pages/`、`auth/`): 参照用サンプル。画面には出ません
  - React Router の設定(`BrowserRouter`)は外しています。`react-router` パッケージは、サンプルの型チェックのために残しています

## export / import

ファイル(モジュール)の中の値は、`export` したものだけが他のファイルから `import` できます。

### named export(名前付きエクスポート)

```tsx
// Button.tsx
export function Button() { return <button>OK</button> }
export const LABEL = 'OK'

// 使う側: 波かっこで、同じ名前を指定する
import { Button, LABEL } from './Button'
import { Button as OkButton } from './Button' // 別名を付ける場合は as
```

### default export(デフォルトエクスポート)

```tsx
// Button.tsx
export default function Button() { return <button>OK</button> }

// 使う側: 波かっこなし。名前は自由に付けられる
import Button from './Button'
import Whatever from './Button' // これも同じものを指す
```

### 違い

| | named export | default export |
| --- | --- | --- |
| 1 ファイルに書ける数 | いくつでも | 1 つだけ |
| import の書き方 | `{ 名前 }` | 波かっこなし |
| import 側の名前 | export した名前(`as` で変更可) | 自由 |
| 名前を間違えた場合 | エラーになる | 気づかないまま動く |

両方を 1 つのファイルで使うこともできます: `import Button, { LABEL } from './Button'`

### 型の export / import

このプロジェクトは `verbatimModuleSyntax` が有効なので、型だけを import するときは `type` が必要です。

```ts
export type User = { id: number; name: string }

import type { User } from './types'
```

## このディレクトリのルール

- **named export を使う**(`export default` は使わない)。名前が揃い、間違いにすぐ気づけます
- コンポーネント名は大文字で始める(小文字だと JSX で HTML タグとして扱われます)
- コンポーネントを書くファイルでは、コンポーネント以外の関数などを一緒に export しない(開発中の自動更新 Fast Refresh が効きにくくなります)

これは学習環境を揃えるための取り決めで、React の必須ルールではありません。`React.lazy` のように default export を前提にする API もあります。

## useEffect

`useEffect` は、React の外にあるもの(タイマー、イベントリスナー、サーバー接続など)とコンポーネントを同期させるために使います。例は `components/useEffectApp.tsx` です。

- レンダー中にタイマーなどを開始しない(`BadTimer`)
- 開始したものは、クリーンアップ関数で止める(`GoodTimer`)
- 開発中は `StrictMode` により、Effect が「実行 → クリーンアップ → 実行」と動きます。クリーンアップがあれば問題ありません
- props や state から計算できる値や、クリックなどのイベントで行う処理には、`useEffect` は不要です

参考:

- [React: useEffect](https://ja.react.dev/reference/react/useEffect)
- [React: そのエフェクトは不要かも](https://ja.react.dev/learn/you-might-not-need-an-effect)
- [MDN: setInterval()](https://developer.mozilla.org/ja/docs/Web/API/Window/setInterval)

## useRef

`useRef` は、再レンダーをまたいで値を覚えておくために使います。`ref.current` を書き換えても再レンダーは起きません。例は `components/useRefApp.tsx`(入力フォームとフォーカス)です。

- 「入力欄にフォーカス」: `inputRef.current?.focus()` でカーソルを移す
- 入力中: 値は入力欄(DOM)が持つので、再レンダーしない
- 追加: ref から値を読んで一覧(`useState`)に加え、フォーカスを戻す

| | useRef | useState |
| --- | --- | --- |
| 値を変えると | 再レンダーしない | 再レンダーする |
| 向いている値 | 画面に出さない値(タイマー ID、クリック回数の記録など) | 画面に出す値 |

- `ref.current` は、レンダー中に読み書きしない(イベントハンドラーや Effect の中で扱う)
- DOM 要素の参照(入力欄へのフォーカスなど)にも使います
- 入力中の値を画面の別の場所に出したい場合は、`useState` で管理します

参考:

- [React: useRef](https://ja.react.dev/reference/react/useRef)
- [React: ref で値を参照する](https://ja.react.dev/learn/referencing-values-with-refs)
- [React: ref で DOM を操作する](https://ja.react.dev/learn/manipulating-the-dom-with-refs)
- [MDN: HTMLElement.focus()](https://developer.mozilla.org/ja/docs/Web/API/HTMLElement/focus)

## memo / useMemo / useCallback

どれも、前回の結果を再利用する(メモ化)ためのものです。例は `components/useMemoApp.tsx` です。

| | 再利用するもの | 使いどころ |
| --- | --- | --- |
| `memo` | コンポーネントの表示 | props が同じなら子を再レンダーしない |
| `useMemo` | 計算した値 | 依存する値が変わったときだけ計算する |
| `useCallback` | 関数 | `memo` の子に関数を渡すとき |

- 最初から全部に付けず、遅さが問題になった場所で使います
- このプロジェクトの React Compiler は、`"use memo"` を書いたコンポーネントを自動でメモ化します。サンプルは `src/components/CompilerMemoDemo.tsx` です

参考:

- [React: memo](https://ja.react.dev/reference/react/memo)
- [React: useMemo](https://ja.react.dev/reference/react/useMemo)
- [React: useCallback](https://ja.react.dev/reference/react/useCallback)

## 配列の操作

練習問題の解答例とメソッドごとの使用例は [ARRAY.md](./ARRAY.md) にまとめています。

## 参考ドキュメント

- [MDN: export](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Statements/export)
- [MDN: import](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Statements/import)
- [MDN: JavaScript モジュール](https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide/Modules)
- [React: コンポーネントのインポートとエクスポート](https://ja.react.dev/learn/importing-and-exporting-components)
