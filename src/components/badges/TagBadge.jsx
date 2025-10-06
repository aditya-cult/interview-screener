const TagBadge = ({ tag }) => {
  const colors = {
    Select: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 border-green-500/40 shadow-green-500/20',
    Maybe: 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 text-yellow-300 border-yellow-500/40 shadow-yellow-500/20',
    Reject: 'bg-gradient-to-r from-red-500/20 to-rose-500/20 text-red-300 border-red-500/40 shadow-red-500/20',
    Hired: 'bg-gradient-to-r from-blue-500/20 to-indigo-500/20 text-blue-300 border-blue-500/40 shadow-blue-500/20',
  };

  return (
    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold border shadow-lg ${colors[tag] || 'bg-gray-700 text-gray-300 border-gray-600'} transition-all duration-200 hover:scale-105`}>
      {tag}
    </span>
  );
};

export default TagBadge;
