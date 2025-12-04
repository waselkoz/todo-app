import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const dataFile = path.join(dataDir, 'tasks.json');

export interface Task {
    id: number;
    title: string;
    dueDate: string | null; // ISO string
    completed: boolean;
    timeSpent: number; // in seconds
    createdAt: string; // ISO string
}

function ensureDataDir() {
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
}

export function getTasks(): Task[] {
    ensureDataDir();
    if (!fs.existsSync(dataFile)) {
        return [];
    }
    const content = fs.readFileSync(dataFile, 'utf-8');
    try {
        return JSON.parse(content);
    } catch (error) {
        return [];
    }
}

export function saveTasks(tasks: Task[]) {
    ensureDataDir();
    fs.writeFileSync(dataFile, JSON.stringify(tasks, null, 2));
}

export function addTask(title: string, dueDate: string | null): Task {
    const tasks = getTasks();
    const newTask: Task = {
        id: Date.now(),
        title,
        dueDate,
        completed: false,
        timeSpent: 0,
        createdAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    saveTasks(tasks);
    return newTask;
}

export function updateTask(id: number, updates: Partial<Task>): Task | null {
    const tasks = getTasks();
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return null;

    const updatedTask = { ...tasks[index], ...updates };
    tasks[index] = updatedTask;
    saveTasks(tasks);
    return updatedTask;
}

export function deleteTask(id: number): boolean {
    const tasks = getTasks();
    const filtered = tasks.filter((t) => t.id !== id);
    if (filtered.length === tasks.length) return false;
    saveTasks(filtered);
    return true;
}
