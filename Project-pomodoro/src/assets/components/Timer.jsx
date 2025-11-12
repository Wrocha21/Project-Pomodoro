import { useContext } from "react"
import { AuthContext } from "../contexts/Context"
import "../css/ComponentsCss/timer.css"

export function Timer(){
  const {setTimeText,timeText} = useContext(AuthContext)
  return(
    <>
      <div className="timer-container">
        <div className="focus-box">
          <ul>
            <li onClick={()=>setTimeText("60:00")}>Pomodoro</li>
            <li onClick={()=>setTimeText("15:00")}>Short break</li>
            <li onClick={()=>setTimeText("25:00")}>Long Break</li>
          </ul>
        </div>
        <div className="timer">
          <span>{timeText}</span>
        </div>
        <div className="start-time">
          <button>START</button>
        </div>
      </div>
    </>
  )
}