
import { Bell, Search } from 'lucide-react';

function Navbar() {
  return (
    <header className="min-h-20 bg-white border-b border-slate-200 px-4 sm:px-6 md:px-8 py-3 flex items-center justify-between gap-3">

      {/* Page Title */}
      <div className="min-w-0 ml-12 md:ml-0">
        <h2 className="text-lg sm:text-xl font-semibold text-slate-800">
          Issue Management
        </h2>

        <p className="text-xs sm:text-sm text-slate-500">
          Track and manage your project issues
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3 sm:gap-5 shrink-0">

        <button
          type="button"
          aria-label="Search"
          className="text-slate-500 hover:text-violet-600 transition"
        >
          <Search size={21} />
        </button>

        <button
          type="button"
          aria-label="Notifications"
          className="text-slate-500 hover:text-violet-600 transition"
        >
          <Bell size={21} />
        </button>

        {/* User Avatar */}
        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center font-semibold">
          A
        </div>

      </div>
    </header>
  );
}

export default Navbar;
