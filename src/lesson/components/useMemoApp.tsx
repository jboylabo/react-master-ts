import { memo, useCallback, useMemo, useState } from "react"

const USERS = ["sato", "suzuki", "takahashi"]

// レンダーや計算が行われた時刻を見るための関数
// 観察用なので、実際のコードではレンダー中に現在時刻を使わない
const now = () => new Date().toLocaleTimeString("ja-JP", { fractionalSecondDigits: 3 })

const filterUsers = (keyword: string) => ({
    users: USERS.filter((user) => user.includes(keyword)),
    at: now(),
})

// ---- memo: props が前回と同じなら、再レンダーしない ----
function PlainChild() {
    return <p>普通の子: {now()}</p>
}

const MemoChild = memo(function MemoChild() {
    return <p>memo の子: {now()}</p>
})

// ---- useCallback: 関数を作り直さず、memo の子に同じ関数を渡す ----
const MemoButton = memo(function MemoButton({ label, onClick }: { label: string; onClick: () => void }) {
    return (
        <p>
            <button onClick={onClick}>選択</button> {label}: {now()}
        </p>
    )
})

export function UseMemoApp() {
    const [count, setCount] = useState(0)
    const [keyword, setKeyword] = useState("")
    const [selected, setSelected] = useState("なし")

    // 毎回新しい関数になるので、memo の子でも再レンダーされる
    const plainSelect = () => setSelected("useCallback なし")
    // 同じ関数を使い回すので、memo が効く
    const callbackSelect = useCallback(() => setSelected("useCallback あり"), [])

    // ---- useMemo: 依存する値が変わったときだけ計算し直す ----
    const plainResult = filterUsers(keyword)
    const memoResult = useMemo(() => filterUsers(keyword), [keyword])

    return (
        <div>
            <h1>UseMemoApp</h1>
            <p>「親を更新」を押して、時刻が変わる行と変わらない行を比べてください。</p>
            <button onClick={() => setCount(count + 1)}>親を更新: {count}</button>

            <h2>memo</h2>
            <PlainChild />
            <MemoChild />

            <h2>useCallback</h2>
            <MemoButton label="useCallback なし" onClick={plainSelect} />
            <MemoButton label="useCallback あり" onClick={callbackSelect} />
            <p>選択中: {selected}</p>

            <h2>useMemo</h2>
            <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="絞り込み" aria-label="絞り込み" />
            <p>毎回計算: {plainResult.users.join(", ")}(計算した時刻 {plainResult.at})</p>
            <p>useMemo: {memoResult.users.join(", ")}(計算した時刻 {memoResult.at})</p>
        </div>
    )
}
