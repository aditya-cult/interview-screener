const StatusBadge = ({ status }) => {
  const getColorClass = () => {
    if (status === 'Call Done') return 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-blue-300 border-blue-500/40 shadow-blue-500/20';
    if (status === 'Call Scheduled') return 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 border-purple-500/40 shadow-purple-500/20';
    if (status === 'WA Confirmed') return 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border-green-500/40 shadow-green-500/20';
    if (status === 'WA Confirmation Pending') return 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 border-yellow-500/40 shadow-yellow-500/20';
    if (status === 'WA Fail') return 'bg-gradient-to-r from-red-500/20 to-rose-500/20 text-red-300 border-red-500/40 shadow-red-500/20';
    return 'bg-gray-700/50 text-gray-400 border-gray-600/30';
  };

  return (
    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold border shadow-lg ${getColorClass()} transition-all duration-200 hover:scale-105`}>
      {status}
    </span>
  );
};

export default StatusBadge;
