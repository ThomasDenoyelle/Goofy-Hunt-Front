import { useEffect, useRef, useState } from "react";

interface useTimerProps {
    initialTime?: number;
    isPaused: boolean;
    onTimeChange?: (seconds: number) => void;
}

export default function useTimer({
    initialTime = 0,
    isPaused,
    onTimeChange,
}: useTimerProps) {
    const [elapsedSeconds, setElapsedSeconds] = useState(initialTime);

    const onTimeChangeRef = useRef(onTimeChange);

    useEffect(() => {
        onTimeChangeRef.current = onTimeChange;
    }, [onTimeChange]);

    useEffect(() => {
        setElapsedSeconds(initialTime);
    }, [initialTime]);

    useEffect(() => {
        if (isPaused) {
            return;
        }

        const interval = window.setInterval(() => {
            setElapsedSeconds((previous) => {
                const next = previous + 1;

                onTimeChangeRef.current?.(next);

                return next;
            });
        }, 1000);

        return () => {
            window.clearInterval(interval);
        };
    }, [isPaused]);

    function addPenalty(seconds: number) {
        setElapsedSeconds((previous) => {
            const next = previous + seconds;

            onTimeChangeRef.current?.(next);

            return next;
        });
    }

    return {
        elapsedSeconds,
        addPenalty,
    };
}

export function formatTime(totalSeconds: number) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
        seconds
    ).padStart(2, "0")}`;
}

