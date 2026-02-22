export default function Navbar({ user }) {
    return (
        <div className="bg-white shadow p-4 flex justify-between">
            <h2 className="font-semibold text-lg">Welcome {user?.name}</h2>
            <span className="text-gray-500">{user?.email}</span>
        </div>
    );
}