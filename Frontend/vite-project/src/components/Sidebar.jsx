import { Home, LogOut } from "lucide-react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Sidebar() {
    const { logout } = useContext(AuthContext);

    return (
        <div className="w-64 bg-gray-900 text-white min-h-screen p-6">
            <h1 className="text-2xl font-bold mb-8">Dashboard</h1>

            <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 cursor-pointer">
                    <Home size={18} /> Home
                </div>

                <button
                    onClick={logout}
                    className="flex items-center gap-2 mt-8 text-red-400"
                >
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </div>
    );
}