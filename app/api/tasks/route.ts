import { NextResponse } from 'next/server';
import { getTasks, addTask } from '@/lib/storage';

export async function GET() {
    const tasks = getTasks();
    return NextResponse.json(tasks);
}

export async function POST(request: Request) {
    const { title, dueDate } = await request.json();
    if (!title) {
        return NextResponse.json({ error: 'Title is required' }, { status: 400 });
    }
    const newTask = addTask(title, dueDate);
    return NextResponse.json(newTask, { status: 201 });
}
