export default function Navbar({ onLogout }) {
  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      <div className="flex items-center gap-3 text-2xl font-bold">
        🎓 Student Management System
      </div>

      <div className="flex items-center gap-4">
        <span className="bg-white/20 px-3 py-1 rounded-full">
          Admin
        </span>
        <button
          onClick={onLogout}
          className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
