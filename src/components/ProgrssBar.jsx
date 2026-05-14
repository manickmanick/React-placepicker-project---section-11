import { useEffect, useState } from "react";
const TIMER = 3000;

export default function ProgressBar({}) {
  const [remainingTime, setRemainingTime] = useState(TIMER);
  useEffect(() => {
    console.log("interval timer");

    const interval = setInterval(() => {
      setRemainingTime((prevTime) => prevTime - 10);
    }, 10);

    return () => {
      clearInterval(interval);
      setRemainingTime(TIMER);
    };
  }, []);
  return (
    <>
      <progress value={remainingTime} max={TIMER}></progress>
    </>
  );
}
