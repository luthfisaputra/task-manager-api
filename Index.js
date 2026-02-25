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

app.post('/tasks', (req, res) => {
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        complete: false
    }

    tasks.push(newTask);

    res.status(200).json(newTask);
});

app.listen(port, () => {
    console.log(`Server running in http://localhost:${port}`);
})