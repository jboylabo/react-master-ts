import { useEffect, useState } from "react"

// Bad: useEffect を使わず、レンダー中にタイマーを開始する
function BadTimer() {
    const [time, setTime] = useState<number>(0)

    // 再レンダーのたびに、新しいタイマーが追加される
    // → タイマーが増え続けて、数字の増え方がどんどん速くなる
    // → 止める処理がないので、画面から消しても動き続ける
    console.log("BadTimer: setInterval を追加")
    setInterval(() => {
        setTime((prevTime) => prevTime + 1)
    }, 1000)

    return <p>{time}</p>
}

// Good: useEffect でタイマーを開始し、クリーンアップで止める
function GoodTimer() {
    const [time, setTime] = useState<number>(0)

    useEffect(() => {
        const id = setInterval(() => {
            // 前の値をもとに更新する。time + 1 と書くと、最初の値 0 のままになり 1 で止まる
            setTime((prevTime) => prevTime + 1)
        }, 1000)

        // クリーンアップ: 画面から消えるときにタイマーを止める
        return () => clearInterval(id)
    }, []) // [] : 表示されたときだけ開始する

    return <p>{time}</p>
}

export function UseEffectApp() {
    const [showGood, setShowGood] = useState(true)
    const [showBad, setShowBad] = useState(false)

    return (
        <div>
            <h1>UseEffectApp</h1>

            <h2>Good: useEffect あり</h2>
            <button onClick={() => setShowGood(!showGood)}>{showGood ? "隠す" : "表示"}</button>
            {showGood && <GoodTimer />}

            <h2>Bad: useEffect なし</h2>
            <p>表示するとタイマーが増え続けます。止めるにはページを再読み込みしてください。</p>
            <button onClick={() => setShowBad(true)}>表示</button>
            {showBad && <BadTimer />}
        </div>
    )
}
