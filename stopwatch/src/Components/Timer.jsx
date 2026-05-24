
import { useState,useRef, useEffect } from "react";
import './Timer.css'
const Timer = () => {

    const [timer , setTimer] = useState(false);
    const[time , setTime] = useState({
        hr:0,
        min:0,
        sec:0
    });
    const [remainingTime, setRemainingTime] = useState(0);

    const hrRef = useRef(null);
    const minRef = useRef(null);
    const secRef = useRef(null);
    function handleStart(){
        console.log("timer started");
        if(remainingTime === 0){
            const totalSeconds = Number(time.hr) * 3600 + Number(time.min) * 60 + Number(time.sec);
             setRemainingTime(totalSeconds);
        }
        
       
      
    }

    useEffect(()=>{
        let intervalId;
        if(timer){
            intervalId = setInterval(() => {
                setRemainingTime((prev)=>{
                    if(prev<=1){
                        clearInterval(intervalId);
                        setTimer(false);
                        return 0;
                    }
                    return prev - 1;
                })
            }, 1000)
        }

        //console.log("remaining time", remainingTime);   
        return () => clearInterval(intervalId);
    },[timer])

    function validateTime(value){
        return value >= 0 && value < 60;
    }

    const hr = Math.floor(remainingTime / 3600);
    const min = Math.floor((remainingTime % 3600) / 60);
    const sec = Math.floor(remainingTime % 60);
  return (
   <div className="timer_wrapper">
    <h1>Timer is {remainingTime}</h1>
   <div className="input_timer">
       <div className = "time">
        <input type="number" placeholder="HH" value = {time.hr} 
        ref={hrRef}
        onClick={()=> hrRef.current.select()}
        onChange = {(e) => setTime({
            ...time,
            hr: e.target.value
        })}

        />

     <input type="number" placeholder="MM" value = {time.min}
      ref={minRef}
        onClick={()=> minRef.current.select()}
     onChange={(e)=>{
            const value = validateTime(Number(e.target.value))
            if(value){
                setTime({
                ...time,
                min: e.target.value
            })
            }
        }}/>

        <input type="number" placeholder="SS" value = {time.sec}  
        ref={secRef}
        onClick={()=> secRef.current.select()}
        onChange={(e)=>{
            const value = validateTime(Number(e.target.value))
            if(value){
                setTime({
                ...time,
                sec: e.target.value
            })
            }
        }}/>
       </div>
    </div>
    <div className="time_left">
        <h3>Countdown</h3>
        <span>{hr.toString().padStart(2,'0')}</span>
        <span>:</span>
        <span>{min.toString().padStart(2,'0')}</span>
        <span>:</span>
        <span>{sec.toString().padStart(2,'0')}</span>
    </div>
  
    <div className="controls">
        <button className = "start_btn" onClick={()=>{
            handleStart();
            setTimer(true);
        }}>
            Start
        </button>
        <button className="stop_btn" onClick={()=> setTimer(false)} disabled={!timer}>
            Stop
        </button>
        <button className="reset_btn" onClick={()=>{
            setTimer(false);
            setTime({
                hr: 0,
                min: 0,
                sec: 0
            });
            setRemainingTime(0);
        }}
        disabled = {remainingTime === 0}
        >
            Reset
        </button>
    </div>
   </div>
  )
}

export default Timer
