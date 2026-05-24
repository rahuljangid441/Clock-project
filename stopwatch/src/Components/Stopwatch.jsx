import { useState , useEffect } from "react";
import "./Stopwatch.css";
const Stopwatch = () => {
    const [timer , setTimer] = useState(false);
    const [time, setTime] = useState(0);
    const [laps , setLap] = useState([]);

    useEffect(()=>{
        let intervalId;

        if(timer){
          intervalId = setInterval(()=>{
                setTime((prevTime) => prevTime + 1);
            },1000)
        }

        return () => clearInterval(intervalId);

    },[timer])

    const hr = Math.floor(time / 3600);
    const min = Math.floor((time % 3600) / 60);
    const sec = Math.floor(time % 60);

    const handleLap = () => {
        console.log("lap added");

        setLap((prev) => [
            ...prev,
            {
                lapTime: `${hr.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`,
                id: Date.now()
            }
        ])
    }

    return (
        <div className="app">

            <h2 className="main-heading">Stopwatch</h2>

            <div className="stopwatch-container">

                <div className="timer">

                    <h1 className="timer-heading">Stopwatch</h1>

                    <div className="timer-time-display">
                        <span className="timer__hour">
                            {hr.toString().padStart(2, '0')}
                        </span>

                        <span>:</span>

                        <span className="timer__minute">
                            {min.toString().padStart(2, '0')}
                        </span>

                        <span>:</span>

                        <span className="timer__second">
                            {sec.toString().padStart(2, '0')}
                        </span>
                    </div>

                </div>

                <div className="controls">

                    <button
                        className="controls__start"
                        onClick={()=>setTimer(true)}
                        disabled={timer}
                    >
                        Start
                    </button>

                    <button
                        className="controls__stop"
                        onClick={() => setTimer(false)}
                        disabled={!timer}
                    >
                        Stop
                    </button>

                    <button
                        className="controls__reset"
                        onClick={() =>{
                            setTimer(false);
                            setTime(0);
                            setLap([]);
                        }}
                        disabled={time === 0}
                    >
                        Reset
                    </button>

                    <button
                        className="laps"
                        onClick={handleLap}
                        disabled={!timer}
                    >
                        Lap
                    </button>

                </div>

                <div className="laps_time">

                    <p>Your Laps are:</p>

                    <ul className="laps-list">

                        {laps.map((lap)=>

                            <li
                                className="lap-item"
                                key={lap.id}
                            >
                                {lap.lapTime}
                            </li>

                        )}

                    </ul>

                </div>

            </div>

        </div>
    )
}

export default Stopwatch