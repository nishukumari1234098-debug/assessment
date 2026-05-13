import React, { useState } from 'react'


const CounterApp = () => {
    const [count, setCount] = useState(0)
    // const [disableed, setDisableed] = useState(true)

    function decrese(){
         setCount(count - 5)

    }

    function increse(){
         setCount(count + 5)
    }

  return (
    <div className='counter'>
        <h1>Counter App</h1>

        <div>
            <h2>Counter : <span>{count}</span></h2>
            <button onClick={decrese} disabled={count===0}>Decrement</button>
            <button onClick={increse} disabled={count === 20}>Increment</button>
            {count >= 20 && (
                <p style={{color: "red", fontSize: "20px"}}>Maximum Limit Reached</p>
            )}
        </div>
    </div>
  )
}

export default CounterApp