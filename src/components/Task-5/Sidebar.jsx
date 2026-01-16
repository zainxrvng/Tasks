export default function Sidebar() {
  return (
    <aside className="w-56 bg-gray-100 p-4 border-r">
      <nav className="space-y-2">
        <a href="#" className="block text-gray-700 hover:text-indigo-600">
          Dashboard
        </a>
        <a href="#" className="block text-gray-700 hover:text-indigo-600">
          Profile
        </a>
        <a href="#" className="block text-gray-700 hover:text-indigo-600">
          Settings
        </a>
      </nav>
    </aside>
  );
}
