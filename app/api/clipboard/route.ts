import { NextResponse } from 'next/server';
import { getClipboardItems, addClipboardItem } from '@/lib/clipboard';

export async function GET() {
    const items = getClipboardItems();
    return NextResponse.json(items);
}

export async function POST(request: Request) {
    try {
        const { content } = await request.json();
        if (!content) {
            return NextResponse.json({ error: 'Content is required' }, { status: 400 });
        }
        const newItem = addClipboardItem(content);
        return NextResponse.json(newItem, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to add item' }, { status: 500 });
    }
}
