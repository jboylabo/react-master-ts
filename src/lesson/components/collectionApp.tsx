/*
Object と Map の練習問題
書く場所: findPrice / countVotes / findWinners の中だけ(UI は完成しています)

【問題 1】Object: グッズの価格を調べる
グッズ名を受け取り、価格を返してください。登録されていない名前は undefined を返します。
例:
- 「ぬいぐるみ」  → 2500
- 「帽子」        → undefined(画面は「商品がありません」)
- 「toString」    → undefined(Object が最初から持っている名前に注意)
使えそうなもの: Object.hasOwn
https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn

【問題 2】Map: 人気投票を数える
投票の配列を受け取り、「キャラクター名 → 票数」の Map を返してください。
例: ["プルート", "グーフィー", "プルート"] → プルート: 2、グーフィー: 1
使えそうなもの: map.get / map.set
https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Map

【問題 3】Map: 一番人気を調べる
問題 2 の Map を受け取り、票数が一番多いキャラクター名を配列で返してください。
条件: 同じ票数なら全員を返す。投票がなければ空の配列を返す。
例:
- ミッキー: 3、ミニー: 1  → ["ミッキー"]
- ミッキー: 2、ミニー: 2  → ["ミッキー", "ミニー"]
使えそうなもの: for...of で Map を繰り返す、map.values()
https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Statements/for...of
*/
import { useState } from "react"

const PRICES: Record<string, number> = {
    "ぬいぐるみ": 2500,
    "キーホルダー": 800,
    "マグカップ": 1500,
}

const VOTES = ["ミッキー", "ミニー", "ドナルド", "ミッキー", "グーフィー", "ミニー", "ミッキー"]

// ---- 問題 1 ----
function findPrice(prices: Record<string, number>, name: string): number | undefined {
    console.log(prices, name) // 引数の確認用。消してかまいません

    if (Object.hasOwn(prices, name)) {
        return prices[name]
    }

    return undefined
}

// ---- 問題 2 ----
function countVotes(votes: string[]): Map<string, number> {
    console.log(votes) // 引数の確認用。消してかまいません

    // ここに書く
    const map = new Map<string, number>()
    for (const vote of votes) {
        const count = map.get(vote) || 0
        map.set(vote, count + 1)
    }

    return map
}

// ---- 問題 3 ----
function findWinners(counts: Map<string, number>): string[] {
    console.log(counts) // 引数の確認用。消してかまいません

    // ここに書く
    const max = Math.max(...Array.from(counts.values()))
    const winners: string[] = []
    for (const [name, count] of counts) {
        if (count === max) {
            winners.push(name)
        }
    }

    return winners
}

export function CollectionApp() {
    const [name, setName] = useState("ぬいぐるみ")
    const price = findPrice(PRICES, name.trim())
    const counts = countVotes(VOTES)
    const winners = findWinners(counts)

    return (
        <div>
            <h1>Object と Map の練習</h1>

            <h2>問題 1: グッズの価格</h2>
            <p>グッズ: {Object.keys(PRICES).join("、")}</p>
            <input value={name} onChange={(e) => setName(e.target.value)} aria-label="グッズ名" />
            <p>結果: {price === undefined ? "商品がありません" : `${price}円`}</p>

            <h2>問題 2: 投票を数える</h2>
            <p>投票: {VOTES.join("、")}</p>
            <p>期待: ミッキー 3、ミニー 2、ドナルド 1、グーフィー 1</p>
            <p>結果:</p>
            <ul>
                {[...counts].map(([character, count]) => (
                    <li key={character}>{character}: {count}</li>
                ))}
            </ul>

            <h2>問題 3: 一番人気</h2>
            <p>期待: ミッキー</p>
            <p>結果: {winners.join("、")}</p>
        </div>
    )
}
