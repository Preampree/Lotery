"use client";

import { useState, useEffect } from 'react';

export default function CountdownTimer() {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        const getNextDrawDate = () => {
            const now = new Date();
            const year = now.getFullYear();
            const month = now.getMonth();
            
            // Thai lottery draw time is around 15:30-16:00 local time (GMT+7)
            // We use 16:00 for a safe end time. 16:00 in GMT+7 is 9:00 in UTC.
            const drawHourUTC = 9;

            let firstDraw = new Date(Date.UTC(year, month, 1, drawHourUTC, 0, 0));
            let secondDraw = new Date(Date.UTC(year, month, 16, drawHourUTC, 0, 0));

            if (now.getTime() > secondDraw.getTime()) {
                // After 16th, next draw is 1st of next month
                return new Date(Date.UTC(year, month + 1, 1, drawHourUTC, 0, 0));
            } else if (now.getTime() > firstDraw.getTime()) {
                // After 1st, next draw is 16th of current month
                return secondDraw;
            } else {
                // Before 1st, next draw is 1st of current month
                return firstDraw;
            }
        };

        const targetDate = getNextDrawDate();

        const calculateTimeLeft = () => {
            const difference = targetDate.getTime() - new Date().getTime();
            if (difference > 0) {
                return {
                    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                    minutes: Math.floor((difference / 1000 / 60) % 60),
                    seconds: Math.floor((difference / 1000) % 60),
                };
            }
            return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        };
        
        setTimeLeft(calculateTimeLeft());

        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const timeUnits = [
        { label: 'วัน', value: timeLeft.days },
        { label: 'ชั่วโมง', value: timeLeft.hours },
        { label: 'นาที', value: timeLeft.minutes },
        { label: 'วินาที', value: timeLeft.seconds },
    ];

    return (
        <div className="flex justify-center items-center gap-2 md:gap-4">
            {timeUnits.map((unit, index) => (
                <div key={index} className="flex flex-col items-center">
                    <div className="w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 flex items-center justify-center bg-primary rounded-xl shadow-lg shadow-primary/30">
                        <span className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground tracking-tighter">
                            {String(unit.value).padStart(2, '0')}
                        </span>
                    </div>
                    <span className="mt-3 text-sm md:text-lg font-semibold text-foreground/80">{unit.label}</span>
                </div>
            ))}
        </div>
    );
}
