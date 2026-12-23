import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  
  const [time, setTime] = useState(0)
  const [isrunning, setIsRunning] = useState (false)

  useEffect (()=>{
    let timerId;
    if(isrunning && time > 0){
      timerId = setInterval(()=>{
      setTime((prev)=> prev - 1)
    },1000)
    }

    if(time === 0){
      setIsRunning(false)
    }

    return ()=> clearInterval(timerId)
  },[isrunning, time])

  const handleStart = ()=>{
    setIsRunning(true)
  }

   const handleSop = ()=>{
    setIsRunning(false)
  }

    const handlreset = ()=>{
    setIsRunning(false)
    setTime(10)
  }

  return (
    <div>
      <h1>Countdown Timer</h1>
      <div>
        <label htmlFor="">set Time (Seconds)</label>
          <input
          type="number"
          min={0}
          value={time}
          onChange={(e) => setTime(Number(e.target.value))}
        />
        <div>
          <h3>Time Left : {time}</h3>
          <button disabled={time <= 0 || isrunning} onClick={handleStart}>Start</button>
          <button disabled={time <= 0 || !isrunning} onClick={handleSop}>Stop</button>
          <button onClick={handlreset}>Resest</button>
        </div>
      </div>
    </div>
  )
}
export default App
