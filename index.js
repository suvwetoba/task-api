const express = require('express');
const app = express();
const port = 3000;

// Update the root route to return JSON
app.get('/', (req, res) => {
    res.json({ "name": "Task API", "version": "1.0", "endpoints": ["/tasks"] });
});

// Add the health check endpoint
app.get('/health', (req, res) => {
    res.json({ "status": "ok" });
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});