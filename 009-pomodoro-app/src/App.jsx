import { useRef, useState } from "react";

const DUR = {
  pomodoro: 25 * 60,
  short: 5 * 60,
  long: 15 * 60,
};

export default function App() {
  const [mode, setMode] = useState("pomodoro");
  const [seconds, setSeconds] = useState(DUR.pomodoro);
  const [isRunning, setIsRunning] = useState(false);
  const [pomoCount, setPomoCount] = useState(0);
  const timerRef = useRef(null);

  const display =
    String(Math.floor(seconds / 60)).padStart(2, "0") +
    ":" +
    String(seconds % 60).padStart(2, "0");

  const startInterval = () => {
    if (timerRef.current || seconds <= 0) return;
    timerRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          setIsRunning(false);
          onPhaseEnd();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    setIsRunning(true);
  };

  const pauseInterval = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    setIsRunning(false);
  };

  const toggleStartPause = () => {
    if (isRunning) pauseInterval();
    else startInterval();
  };

  const setPhase = (nextmode) => {
    setMode(nextmode);
    setSeconds(DUR[nextmode]);
  };

  const onPhaseEnd = () => {
    if (mode === "pomodoro") {
      if (pomoCount < 3) {
        setPomoCount((c) => c + 1);
        setPhase("short");
      } else {
        setPomoCount(0);
        setPhase("long");
      }
    } else if (mode === "short") {
      setPhase("pomodoro");
    } else {
      setPhase("pomodoro");
    }
    setTimeout(startInterval, 0);
  };

  const reset = () => {
   clearInterval(timerRef.current);
    timerRef.current = null;
    setIsRunning(false);
    setSeconds(DUR.pomodoro)
  };
  const skip = () => {
    pauseInterval();
    onPhaseEnd();
  };
  const setPreset = ( nextMode) => {
    pauseInterval();

    setPhase(nextMode)
  };

  return (
    <div className="min-h-screen bg-[rgb(183,79,75)] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#b45551] rounded-2xl shadow-xl ring-1 ring-black/10 p-6 sm:p-8">
        <div className="flex gap-2 mb-6">
          <button
            className={`px-3 py-1.5 rounded-md font-medium transition ${
              mode === "pomodoro"
                ? "bg-white/15 text-white"
                : "text-white/90 hover:text-white"
            }`}
            onClick={() => setPreset('pomodoro')}>Pomodoro</button>
          <button
            className={`px-3 py-1.5 rounded-md font-medium transition ${
              mode === "short"
                ? "bg-white/15 text-white"
                : "text-white/90 hover:text-white"
            }`}
           onClick={() => setPreset('short')}>Short Break</button>
          <button
            className={`px-3 py-1.5 rounded-md font-medium transition ${
              mode === "long"
                ? "bg-white/15 text-white"
                : "text-white/90 hover:text-white"
            }`}
           onClick={() => setPreset('long')}>Long Break</button>
        </div>

        <div className="text-center py-4 sm:py-6">
          <div className="font-extrabold tracking-wide text-white text-[clamp(3rem,10vw,6rem)] leading-none">
            {display}
          </div>
          <div className="mt-2 text-white/80 text-sm">
            cycle progress: {pomoCount}/4
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3">
          <button
            className="w-48 text-lg font-semibold bg-white text-[#a33e3a] rounded-xl py-3 shadow hover:shadow-md active:scale-[0.99] transition"
            onClick={toggleStartPause}
          >
            {isRunning ? "PAUSE" : "START"}
          </button>

          <div className="flex gap-3">
            <button
              className="text-white/90 hover:text-white text-sm underline underline-offset-+4 cursor-pointer"
              onClick={reset}
            >
              Reset
            </button>
            <span className="text-white/30">•</span>
            <button
              className="text-white/90 hover:text-white text-sm underline underline-offset-4"
              onClick={skip}
            >
              Skip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}





{
  /*before code by self*/
}
{
  /* 




import { useState, useRef, useEffect } from "react";

export default function App() {

const [seconds, setSeconds] = useState(25*60);
const [isRunning, setIsRunning] = useState(false)
const timerRef =useRef(null)

const display =
    String(Math.floor(seconds / 60)).padStart(2, "0") +
    ":" +
    String(seconds % 60).padStart(2, "0");

 
const start = () => {
  if (!isRunning){
  if (seconds<=0) return;

  timerRef.current=setInterval(
  () => {
    setSeconds((s) => {
    if (seconds<=1) {
      clearInterval(timerRef.current);
            timerRef.current = null;
            setIsRunning(false);
            return 0;}
return s-1
  })

  }

  ,1000)
setIsRunning(true)
}
else{
  clearInterval(timerRef.current);
      timerRef.current = null;
      setIsRunning(false);

}
}







   const setPreset= (mins) => {
     clearInterval(timerRef.current)
    setSeconds(mins * 60)
        timerRef.current = null;
    setIsRunning(false);
   }

  const reset = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
    setIsRunning(false);
    setSeconds(25)
    };

  return (
    <div className="min-h-screen bg-[rgb(183,79,75)] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-[#b45551] rounded-2xl shadow-xl ring-1 ring-black/10 p-6 sm:p-8">
     
        <div className="flex gap-2 mb-6">
          <button
            className="tab tab-active text-white/95 font-medium px-3 py-1.5 rounded-md transition"
            onClick={() => setPreset(25)}
          >
            Pomodoro
          </button>
          <button
            className="tab text-white/90 hover:text-white font-medium px-3 py-1.5 rounded-md transition"
            onClick={() => setPreset(5)}
          >
            Short Break
          </button>
          <button
            className="tab text-white/90 hover:text-white font-medium px-3 py-1.5 rounded-md transition"
            onClick={() => setPreset(15)}
          >
            Long Break
          </button>
        </div>

       
        <div className="text-center py-4 sm:py-6">
          <div
            className="font-extrabold tracking-wide text-white text-[clamp(3rem,10vw,6rem)] leading-none"
         
          >
            {display}
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-3">
          <button
            className="w-48 text-lg font-semibold bg-white text-[#a33e3a] rounded-xl py-3 shadow hover:shadow-md active:scale-[0.99] transition"
            onClick={start}
          >
            {isRunning ? "PAUSE" : "START"}
          </button>

          <button
            className="text-white/90 hover:text-white text-sm underline underline-offset-4"
            onClick={reset}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}


 */
}
