const express = require('express');
//Import the swagger tools and your JSON file
const swaggerUi = require('swagger-ui-express');
const openApiDocument = require('./openapi.json');

const app = express();
app.use(express.json()); // This allows Express to read JSON request bodies
const port = 3000;

// Tells Express to serve the Swagger UI at the /docs route
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));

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

// Stage 4: PUT (Update) an existing task
app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    // 1. Check if the task exists
    if (taskIndex === -1) {
        return res.status(404).json({ "error": `Task ${taskId} not found` });
    }

    // 2. Validate the request body (Ensure they didn't send an empty package)
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ "error": "Request body cannot be empty" });
    }

    // 3. Update the fields if they were provided
    if (req.body.title !== undefined) {
        tasks[taskIndex].title = req.body.title;
    }
    if (req.body.done !== undefined) {
        tasks[taskIndex].done = req.body.done;
    }

    // 4. Return the updated task
    res.json(tasks[taskIndex]);
});

// Stage 4: DELETE a task
app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    // 1. Check if the task exists
    if (taskIndex === -1) {
        return res.status(404).json({ "error": `Task ${taskId} not found` });
    }

    // 2. Remove the task from the array using splice
    tasks.splice(taskIndex, 1);

    // 3. Return a 204 No Content status (Success, but nothing to send back)
    res.status(204).send();
});

// Stage 7 (Stretch): GET all tasks with Pagination
app.get('/tasks', (req, res) => {
    // 1. Extract query parameters, providing safe defaults if the client forgets them
    // If no limit is provided, we default to 5. If no offset, we start at 0.
    const limit = parseInt(req.query.limit) || 5; 
    const offset = parseInt(req.query.offset) || 0;

    // 2. Apply the control: Slice the array to return only the requested chunk
    const paginatedTasks = tasks.slice(offset, offset + limit);

    // 3. Return the data payload wrapped in helpful metadata
    res.json({
        metadata: {
            total: tasks.length,
            limit: limit,
            offset: offset
        },
        data: paginatedTasks
    });
});