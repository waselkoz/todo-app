'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle, Circle, Trash2, Play, Pause, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface Task {
    id: number;
    title: string;
    dueDate: string | null;
    completed: boolean;
    timeSpent: number;
}

interface TaskItemProps {
    task: Task;
    onUpdate: (task: Task) => void;
    onDelete: (id: number) => void;
}

export default function TaskItem({ task, onUpdate, onDelete }: TaskItemProps) {
    const [isRunning, setIsRunning] = useState(false);
    const [elapsed, setElapsed] = useState(task.timeSpent || 0);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        setElapsed(task.timeSpent || 0);
    }, [task.timeSpent]);

    useEffect(() => {
        if (isRunning) {
            intervalRef.current = setInterval(() => {
                setElapsed((prev) => prev + 1);
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isRunning]);

    const toggleTimer = async () => {
        if (isRunning) {
            setIsRunning(false);
            await updateTaskTime(elapsed);
        } else {
            setIsRunning(true);
        }
    };

    const updateTaskTime = async (newTime: number) => {
        try {
            const res = await fetch(`/api/tasks/${task.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ timeSpent: newTime }),
            });
            const updated = await res.json();
            onUpdate(updated);
        } catch (error) {
            console.error('Failed to update task time', error);
        }
    };

    const toggleCompletion = async () => {
        try {
            const res = await fetch(`/api/tasks/${task.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ completed: !task.completed }),
            });
            const updated = await res.json();
            onUpdate(updated);
        } catch (error) {
            console.error('Failed to toggle completion', error);
        }
    };

    const formatDuration = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        if (h > 0) return `${h}h ${m}m ${s}s`;
        return `${m}m ${s}s`;
    };

    const getDeadlineStatus = () => {
        if (!task.dueDate || task.completed) return null;
        const due = new Date(task.dueDate).getTime();
        const now = Date.now();
        const diff = due - now;

        if (diff < 0) {
            return { text: 'OVERDUE', color: 'text-destructive', animate: 'animate-pulse' };
        } else if (diff < 3600000) { // Less than 1 hour
            const mins = Math.ceil(diff / 60000);
            return { text: `Due in ${mins}m`, color: 'text-orange-500', animate: '' };
        } else if (diff < 86400000) { // Less than 24 hours
            const hours = Math.ceil(diff / 3600000);
            return { text: `Due in ${hours}h`, color: 'text-yellow-500', animate: '' };
        }
        return null;
    };

    const status = getDeadlineStatus();

    return (
        <div
            className={cn(
                "group flex items-center justify-between p-4 rounded-xl border transition-all duration-300 hover:shadow-lg hover:border-primary/30",
                task.completed
                    ? "bg-muted/20 border-transparent opacity-60"
                    : "bg-card border-border",
                isRunning && "border-primary shadow-[0_0_15px_rgba(var(--primary),0.3)] bg-primary/5",
                status?.text === 'OVERDUE' && !task.completed && "border-destructive/50 shadow-[0_0_10px_rgba(var(--destructive),0.2)]"
            )}
        >
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={toggleCompletion}
                    className={cn(
                        "transition-all duration-300 transform hover:scale-110",
                        task.completed ? "text-green-500" : "text-muted-foreground hover:text-primary"
                    )}
                >
                    {task.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
                </button>

                <div className="flex flex-col gap-1">
                    <span
                        className={cn(
                            "font-medium text-lg transition-all",
                            task.completed && "line-through text-muted-foreground"
                        )}
                    >
                        {task.title}
                    </span>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {task.dueDate && (
                            <span className={cn(
                                "flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold transition-all",
                                status ? `${status.color} bg-background/80 ${status.animate}` : "bg-secondary/50"
                            )}>
                                <Clock size={10} />
                                {status ? status.text : format(new Date(task.dueDate), 'MMM d, h:mm a')}
                            </span>
                        )}
                        {elapsed > 0 && (
                            <span className={cn(
                                "font-mono font-medium",
                                isRunning && "text-primary animate-pulse"
                            )}>
                                {formatDuration(elapsed)}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 sm:opacity-100">
                <Button
                    variant={isRunning ? "default" : "outline"}
                    size="sm"
                    onClick={toggleTimer}
                    className={cn(
                        "rounded-full w-8 h-8 p-0 transition-all",
                        isRunning && "bg-primary text-primary-foreground hover:bg-primary/90"
                    )}
                    disabled={task.completed}
                >
                    {isRunning ? <Pause size={14} /> : <Play size={14} className="ml-0.5" />}
                </Button>

                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(task.id)}
                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full w-8 h-8"
                >
                    <Trash2 size={16} />
                </Button>
            </div>
        </div>
    );
}
