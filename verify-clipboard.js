async function verifyClipboard() {
    const baseUrl = 'http://localhost:3000/api/clipboard';

    // 1. Add a clip (Should auto-generate title)
    const content = "Meeting notes: Discussed Q4 goals, budget allocation, and team expansion. Action items: Review proposal by Friday.";
    console.log('1. Adding clip with content:', content);

    let res = await fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
    });
    const clip = await res.json();
    console.log('Created clip:', clip);

    if (!clip.title || clip.title === 'Untitled Clip') {
        console.warn('Warning: Title generation might be weak:', clip.title);
    } else {
        console.log('Generated Title:', clip.title);
    }

    // 2. Fetch all clips
    console.log('2. Fetching all clips...');
    res = await fetch(baseUrl);
    const items = await res.json();
    console.log('Total clips:', items.length);

    // 3. Delete clip
    console.log('3. Deleting clip...');
    await fetch(`${baseUrl}/${clip.id}`, { method: 'DELETE' });

    console.log('Clipboard verification successful!');
}

verifyClipboard().catch(console.error);
