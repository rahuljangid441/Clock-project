import Stopwatch from "./Components/Stopwatch";
import Timer from "./Components/Timer";
import './App.css'
import { useState } from "react";

function App() {

  const [isStopwatch, setIsStopwatch] = useState(null);

  return (
    <div className="app">

      <h1>Stopwatch & Timer</h1>

      <div className="app_btns">

        <button
          onClick={() => setIsStopwatch(true)}
         
        >
          Stopwatch
        </button>

        <button
          onClick={() => setIsStopwatch(false)}
        
        >
          Timer
        </button>

      </div>

      {isStopwatch === true && <Stopwatch />}

      {isStopwatch === false && <Timer />}

    </div>
  );
}

export default App;