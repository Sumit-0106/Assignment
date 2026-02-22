import API from "../api/axios";
import toast from "react-hot-toast";

export default function TaskTable({ tasks, fetchTasks }) {
    const deleteTask = async (id) => {
        await API.delete(`/tasks/${id}`);
        toast.success("Task Deleted");
        fetchTasks();
    };

    const toggleStatus = async (task) => {
        await API.put(`/tasks/${task._id}`, {
            status: task.status === "pending" ? "completed" : "pending",
        });
        fetchTasks();
    };

    return (
        <div className="bg-white shadow rounded p-4">
            <h3 className="font-semibold mb-4">Tasks</h3>

            {tasks.map((task) => (
                <div
                    key={task._id}
                    className="flex justify-between items-center border-b py-2"
                >
                    <div>
                        <p className="font-medium">{task.title}</p>
                        <p className="text-sm text-gray-500">{task.description}</p>
                    </div>

                    <div className="flex gap-2">
                        <button
                            onClick={() => toggleStatus(task)}
                            className="px-2 py-1 bg-green-500 text-white rounded"
                        >
                            {task.status}
                        </button>

                        <button
                            onClick={() => deleteTask(task._id)}
                            className="px-2 py-1 bg-red-500 text-white rounded"
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}