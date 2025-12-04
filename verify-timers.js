async function verifyTimers() {
    const baseUrl = 'http://localhost:3000/api/tasks';

    console.log('1. Creating task for timer test...');
    let res = await fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'Timer Test Task', dueDate: null })
    });
    const task = await res.json();
    console.log('Created task:', task);

    if (task.timeSpent !== 0) throw new Error('Initial timeSpent should be 0');

    console.log('2. Simulating timer update (adding 60 seconds)...');
    res = await fetch(`${baseUrl}/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ timeSpent: 60 })
    });
    const updatedTask = await res.json();
    console.log('Updated task:', updatedTask);

    if (updatedTask.timeSpent !== 60) throw new Error('Failed to update timeSpent');

    console.log('3. Cleaning up...');
    await fetch(`${baseUrl}/${task.id}`, { method: 'DELETE' });

    console.log('Timer verification successful!');
}

verifyTimers().catch(console.error);
