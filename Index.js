const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let tasks = [
    {
        id: 1,
        title: "Setup Project Express",
        complete: true
    },
    {
        id: 2,
        title: "Practice git Branching",
        complete: false
    }
];

app.get('/tasks', (req, res) => {
    res.json(tasks);
});

app.listen(port, () => {
    console.log(`Server running in http://localhost:${port}`);
})