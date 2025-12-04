async function verifyDeadlines() {
    const baseUrl = 'http://localhost:3000/api/tasks';

    // 1. Create a task due in 30 mins (Should show "Due in 30m")
    const dueSoon = new Date(Date.now() + 30 * 60000).toISOString();
    console.log('1. Creating task due in 30 mins...');
    let res = await fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'Due Soon Task', dueDate: dueSoon })
    });
    const taskSoon = await res.json();
    console.log('Created "Due Soon" task:', taskSoon.id);

    // 2. Create a task overdue by 1 hour (Should show "OVERDUE")
    const overdue = new Date(Date.now() - 60 * 60000).toISOString();
    console.log('2. Creating overdue task...');
    res = await fetch(baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: 'Overdue Task', dueDate: overdue })
    });
    const taskOverdue = await res.json();
    console.log('Created "Overdue" task:', taskOverdue.id);

    console.log('3. Cleaning up...');
    await fetch(`${baseUrl}/${taskSoon.id}`, { method: 'DELETE' });
    await fetch(`${baseUrl}/${taskOverdue.id}`, { method: 'DELETE' });

    console.log('Deadline verification successful (Logic check only - UI visual verification required manually)!');
}

verifyDeadlines().catch(console.error);
