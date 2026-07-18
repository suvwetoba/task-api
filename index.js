const express = require('express');
const app = express();
app.use(express.json()); // This allows Express to read JSON request bodies
const port = 3000;

// Stage 2: Our in-memory "database"
let tasks = [
    { id: 1, title: "Set up Express server", done: true },
    { id: 2, title: "Build CRUD endpoints", done: false },
    { id: 3, title: "Push to GitHub", done: false }
];

// Stage 1 Endpoints...
app.get('/', (req, res) => {
    res.json({ "name": "Task API", "version": "1.0", "endpoints": ["/tasks"] });
});
app.get('/health', (req, res) => {
    res.json({ "status": "ok" });
});

// Stage 2: GET all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// Stage 2: GET a single task by ID
app.get('/tasks/:id', (req, res) => {
    // 1. Extract the ID from the URL and convert it to a number
    const taskId = parseInt(req.params.id); 
    
    // 2. Search our array for that specific ID
    const task = tasks.find(t => t.id === taskId); 

    // 3. Handle the response based on whether it exists
    if (task) {
        res.json(task); 
    } else {
        res.status(404).json({ "error": `Task ${taskId} not found` });
    }
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});

// Stage 3: Create a new task
app.post('/tasks', (req, res) => {
    // 1. Look inside the "backpack" (req.body) for the title
    const bodyTitle = req.body.title;

    // 2. Validate the input (The Server Never Trusts the Client)
    if (!bodyTitle || bodyTitle.trim() === '') {
        // Return 400 Bad Request immediately so bad data isn't saved
        return res.status(400).json({ "error": "Task title is required" });
    }

    // 3. Generate the next free ID 
    // (Finds the highest current ID and adds 1. If array is empty, starts at 1)
    const nextId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

    // 4. Construct the new task object
    const newTask = {
        id: nextId,
        title: bodyTitle,
        done: false // Default state for a new order/task
    };

    // 5. Add it to our array (The "Database")
    tasks.push(newTask);

    // 6. Return the "receipt" with a 201 Created status
    res.status(201).json(newTask);
});