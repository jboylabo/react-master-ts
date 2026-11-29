import { useState } from "react"

export function UseStateApp() {
    const [count, setCount] = useState<number>(0)
    const [toggle, setToggle] = useState<boolean>(false)
    
    // 10より大きい場合
    if (count > 10) {
        return (
            <div>
                <h1>UseStateApp</h1>
                <p>Count is greater than 10</p>
            </div>
        )
    }

    // 5かつtoggleがtrueの場合
    if(count === 5 && toggle === true) {
        return (
            <div>
                <h1>5 Count & Toggle True</h1>
                <p>Hi === && 👋☕️</p>
            </div>
        )
    }

    // 通常の表示
    return (
        <div>
            <h1>UseStateApp</h1>
            <p>{count}</p>
            
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setToggle(!toggle)}>Toggle</button>
        </div>
    )
}
