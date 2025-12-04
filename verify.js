// Using native fetch 
// Actually, since we are in a Next.js environment, we might not have node-fetch installed in the root. 
// Let's use the native 'fetch' which is available in Node 18+.

async function verify() {
    const baseUrl = 'http://localhost:3000/api/tasks';

    console.log('1. Fetching tasks (should be empty or existing)...');
    let res = await fetch(baseUrl);
    let tasks = await res.json();
    console.log('Current tasks:', tasks.length);

    console.log('2. Adding a new task...');
    res = await fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'Verification Task', dueDate: new Date().toISOString() })
    });
    const newTask = await res.json();
    console.log('Added task:', newTask);

    if (!newTask.id) throw new Error('Failed to create task');

    console.log('3. Marking task as complete...');
    res = await fetch(`${baseUrl}/${newTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: true })
    });
    const updatedTask = await res.json();
    console.log('Updated task:', updatedTask);

    if (!updatedTask.completed) throw new Error('Failed to update task');

    console.log('4. Deleting task...');
    res = await fetch(`${baseUrl}/${newTask.id}`, {
        method: 'DELETE'
    });
    const deleteResult = await res.json();
    console.log('Delete result:', deleteResult);

    console.log('5. Verifying deletion...');
    res = await fetch(baseUrl);
    tasks = await res.json();
    const exists = tasks.some(t => t.id === newTask.id);
    if (exists) throw new Error('Task was not deleted');

    console.log('Verification successful!');
}

verify().catch(console.error);
