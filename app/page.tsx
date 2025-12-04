'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import FocusTimer from '@/components/FocusTimer';
import TaskItem from '@/components/TaskItem';

import ClipboardBoard from '@/components/ClipboardBoard';

interface Task {
  id: number;
  title: string;
  dueDate: string | null;
  completed: boolean;
  timeSpent: number;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState('');
  const [newDate, setNewDate] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await fetch('/api/tasks');
        const data = await res.json();
        setTasks(data);
      } catch (error) {
        console.error('Failed to fetch tasks', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;

    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: newTask,
          dueDate: newDate || null,
        }),
      });
      const task = await res.json();
      setTasks([...tasks, task]);
      setNewTask('');
      setNewDate('');
    } catch (error) {
      console.error('Failed to add task', error);
    }
  };

  const handleTaskUpdate = (updatedTask: Task) => {
    setTasks(tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)));
  };

  const deleteTask = async (id: number) => {
    try {
      await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (error) {
      console.error('Failed to delete task', error);
    }
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  return (
    <main className="min-h-screen bg-background p-4 md:p-8 flex justify-center">
      <ClipboardBoard />
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Left Column: Focus Timer */}
        <div className="md:col-span-1 space-y-6">
          <FocusTimer />

          <Card className="glass border-none p-6 text-center hidden md:block">
            <h3 className="text-lg font-bold text-muted-foreground uppercase tracking-widest mb-2">Stats</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card/50 p-3 rounded-lg">
                <div className="text-2xl font-bold text-primary">{activeTasks.length}</div>
                <div className="text-xs text-muted-foreground uppercase">Pending</div>
              </div>
              <div className="bg-card/50 p-3 rounded-lg">
                <div className="text-2xl font-bold text-green-500">{completedTasks.length}</div>
                <div className="text-xs text-muted-foreground uppercase">Done</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Task List */}
        <div className="md:col-span-2 space-y-6">
          <Card className="glass border-none shadow-2xl">
            <CardHeader>
              <CardTitle className="text-3xl font-black uppercase tracking-tighter text-center bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Mission Control
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={addTask} className="flex gap-2 flex-col sm:flex-row">
                <Input
                  placeholder="Enter new mission objective..."
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  className="flex-1 bg-background/50 border-input/50 focus:border-primary transition-all"
                />
                <Input
                  type="datetime-local"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full sm:w-auto bg-background/50 border-input/50"
                  aria-label="Set Deadline"
                  title="Set Deadline"
                />
                <Button type="submit" className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-wider">
                  <Plus size={18} className="mr-1" /> Add
                </Button>
              </form>

              <div className="space-y-3">
                {loading ? (
                  <div className="flex justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
                  </div>
                ) : tasks.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-muted rounded-xl">
                    <p className="text-muted-foreground">No active missions. Standby.</p>
                  </div>
                ) : (
                  <>
                    {activeTasks.map((task) => (
                      <TaskItem
                        key={task.id}
                        task={task}
                        onUpdate={handleTaskUpdate}
                        onDelete={deleteTask}
                      />
                    ))}

                    {completedTasks.length > 0 && (
                      <>
                        <div className="relative py-4">
                          <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-muted"></span>
                          </div>
                          <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">Completed Missions</span>
                          </div>
                        </div>
                        <div className="opacity-60 hover:opacity-100 transition-opacity">
                          {completedTasks.map((task) => (
                            <TaskItem
                              key={task.id}
                              task={task}
                              onUpdate={handleTaskUpdate}
                              onDelete={deleteTask}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
