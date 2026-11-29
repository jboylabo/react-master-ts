/*
【問題】配列の検索
ディズニーのキャラクターを検索し、一致するキャラクターがいれば
「検索した人物は実在します」と表示してください。

書く場所: 下の searchCharacter 関数の中だけ(UI は完成しています)

条件:
- 名前が完全に一致したら true、それ以外は false を返す
- 入力の前後の空白は無視する

例:
- 「ミッキーマウス」     → 検索した人物は実在します
- 「  グーフィー  」     → 検索した人物は実在します
- 「ミッキー」           → 見つかりません
- 「ピカチュウ」         → 見つかりません
- 何も入力しない         → 見つかりません

追加問題(任意。UI や戻り値の型も変えて挑戦してください):
1. 「ミッキー」のような名前の一部でも見つかるようにする
2. 一致した名前をすべて一覧で表示する
*/
import { useState } from "react"

const CHARACTERS = [
    "ミッキーマウス",
    "ミニーマウス",
    "ドナルドダック",
    "デイジーダック",
    "グーフィー",
    "プルート",
]

// この関数の中身を書いてください
function searchCharacter(characters: string[], keyword: string): boolean {
    console.log(characters, keyword) // 引数の確認用。消してかまいません

    const result = CHARACTERS.includes(keyword.trim())

    return result
}

export function SearchApp() {
    const [keyword, setKeyword] = useState("")
    // null は、まだ検索していない状態
    const [found, setFound] = useState<boolean | null>(null)

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault()
        setFound(searchCharacter(CHARACTERS, keyword))
    }

    return (
        <div>
            <h1>キャラクター検索</h1>
            <p>{CHARACTERS.join("、")}</p>

            <form onSubmit={handleSubmit}>
                <input
                    value={keyword}
                    onChange={(e) => {
                        setKeyword(e.target.value)
                        setFound(null)
                    }}
                    placeholder="キャラクター名"
                    aria-label="キャラクター名"
                />
                <button type="submit">検索</button>
            </form>

            {found !== null && <p>{found ? "検索した人物は実在します" : "見つかりません"}</p>}
        </div>
    )
}
