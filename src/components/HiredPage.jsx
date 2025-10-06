import { CheckCircleIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';

const HiredPage = ({ store }) => {
  const hiredCandidates = store.getHiredCandidates();

  const handleExportCSV = () => {
    if (hiredCandidates.length === 0) {
      alert('No hired candidates to export');
      return;
    }

    // Create CSV content
    const headers = ['ID', 'Name', 'Phone', 'Hired At', 'Note', 'AI Score', 'Split Shift', 'Own Vehicle'];
    const rows = hiredCandidates.map(c => [
      c.id,
      c.name,
      c.phone,
      new Date(c.hired_at).toLocaleString(),
      c.hired_note || '',
      c.ai_score || '',
      c.split_shift || '',
      c.own_vehicle || ''
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    // Download
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hired_candidates_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <CheckCircleIcon className="w-8 h-8 text-green-400" />
            <div>
              <h2 className="text-2xl font-bold text-white">Hired Candidates</h2>
              <p className="text-sm text-gray-400 mt-1">
                {hiredCandidates.length} candidate{hiredCandidates.length !== 1 ? 's' : ''} hired
              </p>
            </div>
          </div>

          {hiredCandidates.length > 0 && (
            <button
              onClick={handleExportCSV}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-200 shadow-lg shadow-green-500/30"
            >
              <ArrowDownTrayIcon className="w-4 h-4" />
              <span className="text-sm font-medium">Export CSV</span>
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {hiredCandidates.length === 0 ? (
          <div className="text-center py-12">
            <CheckCircleIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500">No candidates hired yet</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {hiredCandidates.map((candidate) => (
              <div
                key={candidate.id}
                className="bg-gray-900 rounded-lg border border-gray-800 p-6 hover:border-green-500/30 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-white">{candidate.name}</h3>
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-semibold rounded-full border border-green-500/30">
                        HIRED
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Phone</p>
                        <p className="text-sm text-gray-300">{candidate.phone}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Hired On</p>
                        <p className="text-sm text-gray-300">
                          {new Date(candidate.hired_at).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">AI Score</p>
                        <p className="text-sm text-gray-300">
                          {candidate.ai_score ? (
                            <span className={`font-semibold ${
                              candidate.ai_score >= 8 ? 'text-green-400' :
                              candidate.ai_score >= 5 ? 'text-yellow-400' : 'text-red-400'
                            }`}>
                              {candidate.ai_score}/10
                            </span>
                          ) : '--'}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Source</p>
                        <p className="text-sm text-gray-300">{candidate.source}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Split Shift</p>
                        <p className="text-sm text-gray-300">{candidate.split_shift || '--'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Own Vehicle</p>
                        <p className="text-sm text-gray-300">{candidate.own_vehicle || '--'}</p>
                      </div>
                    </div>

                    {candidate.hired_note && (
                      <div className="bg-gray-800 rounded p-3 border border-gray-700">
                        <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Note</p>
                        <p className="text-sm text-gray-300">{candidate.hired_note}</p>
                      </div>
                    )}
                  </div>

                  <CheckCircleIcon className="w-12 h-12 text-green-400 flex-shrink-0 ml-4" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HiredPage;
