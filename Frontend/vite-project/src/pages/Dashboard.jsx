import { useEffect, useState, useContext } from "react";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskTable from "../components/TaskTable";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
    const { user } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => {
        const { data } = await API.get("/tasks");
        setTasks(data.tasks || data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <div className="flex">
            <Sidebar />

            <div className="flex-1 bg-gray-100 min-h-screen">
                <Navbar user={user} />

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <TaskForm fetchTasks={fetchTasks} />
                    <TaskTable tasks={tasks} fetchTasks={fetchTasks} />
                </div>
            </div>
        </div>
    );
}