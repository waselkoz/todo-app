import { NextResponse } from 'next/server';
import { deleteClipboardItem } from '@/lib/clipboard';

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const success = deleteClipboardItem(parseInt(id));

    if (!success) {
        return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
}
