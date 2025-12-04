async function verifyClipboardEnhancements() {
    const baseUrl = 'http://localhost:3000/api/clipboard';

    // 1. Add a clip with formatting and keywords
    const content = `Project Alpha Kickoff
  
  Important Goals:
  - Complete phase 1 by Friday.
  - Secure budget approval.
  
  Action Items:
  * Schedule team meeting.
  * Review design docs.
  
  Note: This is a critical milestone.`;

    console.log('1. Adding complex clip...');

    let res = await fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content })
    });
    const clip = await res.json();
    console.log('Created clip ID:', clip.id);

    // 2. Verify Summary Extraction
    if (clip.summary && clip.summary.length > 0) {
        console.log('SUCCESS: Summary extracted:', clip.summary);
    } else {
        console.error('FAILURE: No summary extracted.');
    }

    // 3. Clean up
    await fetch(`${baseUrl}/${clip.id}`, { method: 'DELETE' });
    console.log('Verification complete.');
}

verifyClipboardEnhancements().catch(console.error);
