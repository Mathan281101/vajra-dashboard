export default function Header() {
  return (
    <header className="">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-gray-600">Reports</span>
          <span className="text-gray-400">/</span>
          <span className="text-blue-600 font-medium">Bio Medical</span>
        </div>

        <div className="flex items-center gap-4">
          {/* Organization Selector */}
          <select className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 bg-white">
            <option>Devi Bio Medical</option>
          </select>

          {/* User Dropdown */}
          <select className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 bg-white">
            <option>Vijayanagor</option>
          </select>

          {/* Icons */}
          <button className="p-2 hover:bg-gray-100 rounded-lg">🔔</button>
          <button className="p-2 hover:bg-gray-100 rounded-lg">⚙️</button>
          <button className="p-2 hover:bg-gray-100 rounded-lg">👤</button>
        </div>
      </div>
    </header>
  );
}
