import { useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

export default function TaskForm({ fetchTasks }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/tasks", { title, description });
            toast.success("Task Created");
            setTitle("");
            setDescription("");
            fetchTasks();
        } catch (err) {
            toast.error("Error creating task");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-4 shadow rounded">
            <h3 className="font-semibold mb-2">Create Task</h3>

            <input
                type="text"
                placeholder="Title"
                className="w-full border p-2 mb-2 rounded"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />

            <textarea
                placeholder="Description"
                className="w-full border p-2 mb-2 rounded"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button className="bg-blue-600 text-white px-4 py-2 rounded">
                Add Task
            </button>
        </form>
    );
}