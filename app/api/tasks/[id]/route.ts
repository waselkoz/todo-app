import { NextResponse } from 'next/server';
import { updateTask, deleteTask } from '@/lib/storage';

export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const updates = await request.json();
    const updatedTask = updateTask(parseInt(id), updates);

    if (!updatedTask) {
        return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    return NextResponse.json(updatedTask);
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const success = deleteTask(parseInt(id));

    if (!success) {
        return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
}
