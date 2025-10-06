import { UsersIcon, CalendarIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const Sidebar = ({ currentPage, onPageChange, counts }) => {
  const menuItems = [
    { id: 'candidates', label: 'Candidates', icon: UsersIcon, count: counts.candidates },
    { id: 'schedule', label: 'Schedule & Errors', icon: CalendarIcon, count: counts.schedule },
    { id: 'hired', label: 'Hired', icon: CheckCircleIcon, count: counts.hired },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950 border-r border-gray-800/50 flex flex-col h-screen shadow-2xl">
      {/* Logo/Title */}
      <div className="p-6 border-b border-gray-800/50 bg-gradient-to-br from-indigo-600/10 to-purple-600/10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-white font-bold text-xl">AI</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">AI Screener</h1>
            <p className="text-xs text-gray-400 mt-0.5">cult.fit Hiring</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-xl shadow-indigo-500/30 scale-105'
                  : 'text-gray-400 hover:bg-gray-800/50 hover:text-white hover:scale-102'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span className="font-medium">{item.label}</span>
              </div>
              {item.count > 0 && (
                <span className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all ${
                  isActive ? 'bg-white text-indigo-600 shadow-lg' : 'bg-gray-800 text-gray-300 group-hover:bg-gray-700'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800/50 bg-gray-900/50">
        <p className="text-xs text-gray-500 text-center font-medium">
          Demo Dashboard v1.0
        </p>
      </div>
    </div>
  );
};

export default Sidebar;
