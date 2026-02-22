const Task = require("../models/Task");

exports.createTask = async (req, res) => {
    const task = await Task.create({
        ...req.body,
        user: req.user._id,
    });
    res.status(201).json(task);
};

exports.getTasks = async (req, res) => {
    const { search, status } = req.query;

    let query = { user: req.user._id };

    if (search) {
        query.title = { $regex: search, $options: "i" };
    }

    if (status) {
        query.status = status;
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json(tasks);
};

exports.updateTask = async (req, res) => {
    const task = await Task.findOneAndUpdate(
        { _id: req.params.id, user: req.user._id },
        req.body,
        { new: true }
    );
    res.json(task);
};

exports.deleteTask = async (req, res) => {
    await Task.findOneAndDelete({
        _id: req.params.id,
        user: req.user._id,
    });
    res.json({ message: "Task removed" });
};