import { useRef, useState } from "react"

export function UseRefApp() {
    // DOM 要素(入力欄)を参照する ref。最初は null で、表示されると要素が入る
    const inputRef = useRef<HTMLInputElement>(null)
    // 一覧は画面に出す値なので useState を使う
    const [memos, setMemos] = useState<string[]>([])

    // 入力中は増えず、追加したときだけ増える
    console.log("UseRefApp: render")

    const handleFocus = () => {
        inputRef.current?.focus()
    }

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault()
        // ref.current はレンダー中ではなく、イベントハンドラーや Effect の中で読み書きする
        const input = inputRef.current
        if (!input) return

        const text = input.value.trim()
        if (text) {
            setMemos((prev) => [...prev, text])
            input.value = ""
        }
        // 続けて入力できるように、フォーカスを戻す
        input.focus()
    }

    return (
        <div>
            <h1>UseRefApp</h1>
            <p>「入力欄にフォーカス」を押すと、そのままキーボードで入力できます。Enter でも追加できます。</p>

            <button type="button" onClick={handleFocus}>入力欄にフォーカス</button>

            <form onSubmit={handleSubmit}>
                {/* value を持たせない(非制御)ので、文字を打っても再レンダーされない */}
                <input ref={inputRef} type="text" placeholder="メモを入力" aria-label="メモ" />
                <button type="submit">追加</button>
            </form>

            <ul>
                {memos.map((memo, index) => (
                    // 並べ替えや削除をしない一覧なので、index を key にしている
                    <li key={index}>{memo}</li>
                ))}
            </ul>
        </div>
    )
}
