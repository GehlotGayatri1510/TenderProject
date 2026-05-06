import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date(); // Current date and time
      const target = new Date(targetDate); // The target date passed as prop
      const differenceInTime = target - now; // Difference in milliseconds

      if (differenceInTime <= 0) {
        // If the target date is already passed or it's the target date
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      // Calculate days, hours, minutes, and seconds remaining
      const days = Math.floor(differenceInTime / (1000 * 60 * 60 * 24));
      const hours = Math.floor((differenceInTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((differenceInTime % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((differenceInTime % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    // Initial calculation when the component mounts
    calculateTimeLeft();

    // Update the countdown every second
    const intervalId = setInterval(calculateTimeLeft, 1000);

    // Cleanup the interval on component unmount
    return () => clearInterval(intervalId);
  }, [targetDate]); // Re-run when targetDate prop changes

  return (
    <div style={{marginTop: '100px'}}>
       
        {String(timeLeft.days).padStart(2, '0')}:
        {String(timeLeft.hours).padStart(2, '0')}:
        {String(timeLeft.minutes).padStart(2, '0')}:
        {String(timeLeft.seconds).padStart(2, '0')}
      
    </div>
  );
};

export default CountdownTimer;
