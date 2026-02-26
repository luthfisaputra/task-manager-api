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

app.put('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({
            message: "Tugas tidak ditemukan"
        });
    }

    task.title = req.body.title || task.title;
    if (req.body.complete !== undefined) {
        task.complete = req.body.complete;
    }

    res.json(task);
});

app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === taskId);

    if (taskIndex === -1) {
        return res.status(404).json({
            message: "Tugas berhasil dihapus"
        })
    }
});

app.listen(port, () => {
    console.log(`Server running in http://localhost:${port}`);
})