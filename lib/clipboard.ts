import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');
const clipboardFile = path.join(dataDir, 'clipboard.json');

export interface ClipboardItem {
    id: number;
    title: string;
    content: string;
    summary: string[]; // Array of important points
    createdAt: string;
}

function ensureDataDir() {
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
}

export function getClipboardItems(): ClipboardItem[] {
    ensureDataDir();
    if (!fs.existsSync(clipboardFile)) {
        return [];
    }
    const content = fs.readFileSync(clipboardFile, 'utf-8');
    try {
        return JSON.parse(content);
    } catch (error) {
        return [];
    }
}

export function saveClipboardItems(items: ClipboardItem[]) {
    ensureDataDir();
    fs.writeFileSync(clipboardFile, JSON.stringify(items, null, 2));
}

// Simple NLP-like heuristic to generate a title
function generateTitle(content: string): string {
    const cleanContent = content.trim();
    if (!cleanContent) return 'Untitled Clip';

    const firstLine = cleanContent.split('\n')[0].trim();
    if (firstLine.length > 0 && firstLine.length < 50) {
        return firstLine;
    }

    const capitalizedWords = cleanContent.match(/[A-Z][a-z]+/g);
    if (capitalizedWords && capitalizedWords.length > 0) {
        const uniqueWords = Array.from(new Set(capitalizedWords)).slice(0, 3);
        return uniqueWords.join(' ');
    }

    const words = cleanContent.split(/\s+/);
    return words.slice(0, 5).join(' ') + (words.length > 5 ? '...' : '');
}

// Extract important points (sentences with keywords or bullet points)
function extractSummary(content: string): string[] {
    const lines = content.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    const summary: string[] = [];

    // Keywords that might indicate importance
    const keywords = ['important', 'note', 'remember', 'key', 'goal', 'deadline', 'action', 'todo'];

    for (const line of lines) {
        // Check for bullet points
        if (line.match(/^[-*•]/)) {
            summary.push(line);
            continue;
        }

        // Check for keywords
        const lowerLine = line.toLowerCase();
        if (keywords.some(k => lowerLine.includes(k))) {
            summary.push(line);
            continue;
        }
    }

    // If no specific points found, take the first sentence if it's not the title
    if (summary.length === 0 && lines.length > 1) {
        summary.push(lines[1]);
    }

    return summary.slice(0, 3); // Limit to top 3 points
}

export function addClipboardItem(content: string): ClipboardItem {
    const items = getClipboardItems();
    const title = generateTitle(content);
    const summary = extractSummary(content);

    const newItem: ClipboardItem = {
        id: Date.now(),
        title,
        content,
        summary,
        createdAt: new Date().toISOString(),
    };

    items.unshift(newItem);
    saveClipboardItems(items);
    return newItem;
}

export function deleteClipboardItem(id: number): boolean {
    const items = getClipboardItems();
    const filtered = items.filter((i) => i.id !== id);
    if (filtered.length === items.length) return false;
    saveClipboardItems(filtered);
    return true;
}
