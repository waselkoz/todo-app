'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, Pause, RotateCcw, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function FocusTimer() {
    const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes in seconds
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState<'focus' | 'break'>('focus');

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Play sound or notify
        }

        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? 30 * 60 : 5 * 60);
    };

    const switchMode = () => {
        const newMode = mode === 'focus' ? 'break' : 'focus';
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(newMode === 'focus' ? 30 * 60 : 5 * 60);
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const progress = mode === 'focus'
        ? ((30 * 60 - timeLeft) / (30 * 60)) * 100
        : ((5 * 60 - timeLeft) / (5 * 60)) * 100;

    return (
        <Card className={cn(
            "w-full glass border-none shadow-2xl overflow-hidden transition-all duration-500",
            isActive && "neon-border"
        )}>
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-center gap-2 text-2xl font-bold uppercase tracking-widest">
                    <Zap className={cn("w-6 h-6", isActive ? "text-primary animate-pulse" : "text-muted-foreground")} />
                    <span className={isActive ? "text-primary neon-text" : "text-muted-foreground"}>
                        {mode === 'focus' ? 'Focus Mode' : 'Recharge'}
                    </span>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-6 pt-4">
                <div className="relative flex items-center justify-center">
                    {/* Progress Ring Background */}
                    <svg className="w-48 h-48 transform -rotate-90">
                        <circle
                            cx="96"
                            cy="96"
                            r="88"
                            className="stroke-muted fill-none"
                            strokeWidth="8"
                        />
                        <circle
                            cx="96"
                            cy="96"
                            r="88"
                            className={cn(
                                "fill-none transition-all duration-1000 ease-linear",
                                mode === 'focus' ? "stroke-primary" : "stroke-accent"
                            )}
                            strokeWidth="8"
                            strokeDasharray={2 * Math.PI * 88}
                            strokeDashoffset={2 * Math.PI * 88 * (1 - progress / 100)}
                            strokeLinecap="round"
                        />
                    </svg>

                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <span className={cn(
                            "text-5xl font-black tabular-nums tracking-tighter",
                            isActive && "neon-text"
                        )}>
                            {formatTime(timeLeft)}
                        </span>
                        <span className="text-xs text-muted-foreground mt-1 uppercase tracking-widest font-semibold">
                            {isActive ? 'Running' : 'Paused'}
                        </span>
                    </div>
                </div>

                <div className="flex gap-4 w-full justify-center">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={resetTimer}
                        className="rounded-full w-12 h-12 hover:bg-destructive/20 hover:text-destructive hover:border-destructive"
                    >
                        <RotateCcw size={20} />
                    </Button>

                    <Button
                        size="lg"
                        onClick={toggleTimer}
                        className={cn(
                            "rounded-full w-20 h-20 transition-all duration-300 shadow-lg",
                            isActive
                                ? "bg-secondary hover:bg-secondary/80 text-foreground"
                                : "bg-primary hover:bg-primary/90 text-primary-foreground hover:scale-105"
                        )}
                    >
                        {isActive ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
                    </Button>

                    <Button
                        variant="outline"
                        size="icon"
                        onClick={switchMode}
                        className="rounded-full w-12 h-12 hover:bg-accent/20 hover:text-accent hover:border-accent"
                    >
                        <Zap size={20} />
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
