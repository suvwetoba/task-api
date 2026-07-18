const express = require('express');
const app = express();
const port = 3000;

// Stage 0: Hello message
app.get('/', (req, res) => {
    res.send('Hello, server!');
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});