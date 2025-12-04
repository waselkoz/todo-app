'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Clipboard, Sparkles, Trash2, Copy, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ClipboardItem {
    id: number;
    title: string;
    content: string;
    summary?: string[];
    createdAt: string;
}

export default function ClipboardBoard() {
    const [items, setItems] = useState<ClipboardItem[]>([]);
    const [newItem, setNewItem] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const res = await fetch('/api/clipboard');
            const data = await res.json();
            setItems(data);
        } catch (error) {
            console.error('Failed to fetch clipboard items', error);
        }
    };

    const addItem = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newItem.trim()) return;

        setLoading(true);
        try {
            const res = await fetch('/api/clipboard', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content: newItem }),
            });
            const item = await res.json();
            setItems([item, ...items]);
            setNewItem('');
        } catch (error) {
            console.error('Failed to add item', error);
        } finally {
            setLoading(false);
        }
    };

    const deleteItem = async (id: number) => {
        try {
            await fetch(`/api/clipboard/${id}`, { method: 'DELETE' });
            setItems(items.filter((i) => i.id !== id));
        } catch (error) {
            console.error('Failed to delete item', error);
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <>
            <Button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-8 right-8 rounded-full w-14 h-14 shadow-2xl z-50 bg-accent hover:bg-accent/90 text-white animate-pulse-slow"
            >
                <Clipboard size={24} />
            </Button>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <Card className="w-full max-w-4xl h-[80vh] glass border-none flex flex-col relative animate-in fade-in zoom-in-95 duration-300">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
                        >
                            <X size={24} />
                        </Button>

                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-2xl font-bold uppercase tracking-widest text-accent">
                                <Sparkles className="w-6 h-6" />
                                AI Smart Clipboard
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="flex-1 flex flex-col gap-6 overflow-hidden">
                            <form onSubmit={addItem} className="flex gap-2">
                                <Input
                                    placeholder="Paste text here for AI analysis..."
                                    value={newItem}
                                    onChange={(e) => setNewItem(e.target.value)}
                                    className="flex-1 bg-background/50 border-input/50 focus:border-accent"
                                />
                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="bg-accent hover:bg-accent/90 text-white font-bold uppercase tracking-wider min-w-[100px]"
                                >
                                    {loading ? (
                                        <Sparkles className="animate-spin" />
                                    ) : (
                                        <>
                                            <Sparkles size={18} className="mr-1" /> Analyze
                                        </>
                                    )}
                                </Button>
                            </form>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto pr-2 pb-4">
                                {items.length === 0 ? (
                                    <div className="col-span-full text-center py-12 text-muted-foreground border-2 border-dashed border-muted rounded-xl">
                                        No clips found. Paste something to get started.
                                    </div>
                                ) : (
                                    items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="group relative bg-card/80 border border-border rounded-xl p-4 hover:shadow-lg hover:border-accent/50 transition-all duration-300 flex flex-col gap-2 h-[300px]"
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <h4 className="font-bold text-lg line-clamp-1 text-accent" title={item.title}>
                                                    {item.title}
                                                </h4>
                                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => copyToClipboard(item.content)}
                                                        className="h-6 w-6 text-muted-foreground hover:text-primary"
                                                    >
                                                        <Copy size={14} />
                                                    </Button>
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        onClick={() => deleteItem(item.id)}
                                                        className="h-6 w-6 text-muted-foreground hover:text-destructive"
                                                    >
                                                        <Trash2 size={14} />
                                                    </Button>
                                                </div>
                                            </div>

                                            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                                                {item.summary && item.summary.length > 0 && (
                                                    <div className="bg-accent/10 p-2 rounded-md border border-accent/20">
                                                        <h5 className="text-xs font-bold text-accent uppercase mb-1 flex items-center gap-1">
                                                            <Sparkles size={10} /> Important Points
                                                        </h5>
                                                        <ul className="list-disc list-inside text-xs text-muted-foreground space-y-1">
                                                            {item.summary.map((point, idx) => (
                                                                <li key={idx} className="line-clamp-2">{point}</li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                                <div className="bg-background/50 rounded-md p-2 text-sm text-muted-foreground font-mono whitespace-pre-wrap">
                                                    {item.content}
                                                </div>
                                            </div>

                                            <div className="text-[10px] text-muted-foreground uppercase tracking-wider text-right">
                                                AI Generated
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </>
    );
}
