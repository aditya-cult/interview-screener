import { useState } from 'react';
import { 
  PlusIcon, 
  ArrowUpTrayIcon
} from '@heroicons/react/24/outline';
import CandidateTable from './CandidateTable';
import AddCandidateModal from './modals/AddCandidateModal';
import UploadCSVModal from './modals/UploadCSVModal';

const CandidatesPage = ({ store }) => {
  const [activeTab, setActiveTab] = useState('Select');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);

  const tabs = ['Select', 'Maybe', 'Reject'];

  const candidates = store.getCandidatesByTag(activeTab);

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-gray-800/50 bg-gradient-to-br from-gray-900 to-gray-950">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">Candidates</h2>
            <p className="text-sm text-gray-400">Manage and screen potential hires</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center space-x-2 px-4 py-2.5 bg-gray-800/80 hover:bg-gray-700 text-gray-300 hover:text-white rounded-xl transition-all duration-200 border border-gray-700/50 hover:border-gray-600 hover:shadow-lg transform hover:scale-105"
            >
              <ArrowUpTrayIcon className="w-4 h-4" />
              <span className="text-sm font-medium">Upload CSV</span>
            </button>
            
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white rounded-xl transition-all duration-200 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transform hover:scale-105"
            >
              <PlusIcon className="w-4 h-4" />
              <span className="text-sm font-semibold">Add Candidate</span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2">
          {tabs.map((tab) => {
            const count = store.getCandidatesByTag(tab).length;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 transform hover:scale-105 ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                    : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800 hover:text-white border border-gray-700/30'
                }`}
              >
                {tab} {count > 0 && <span className="ml-1.5 opacity-80">({count})</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto p-6">
        {candidates.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No candidates in this category</p>
          </div>
        ) : (
          <CandidateTable candidates={candidates} store={store} />
        )}
      </div>

      {/* Modals */}
      {showAddModal && (
        <AddCandidateModal
          onClose={() => setShowAddModal(false)}
          onAdd={(data) => {
            store.addCandidate(data);
            setShowAddModal(false);
          }}
        />
      )}

      {showUploadModal && (
        <UploadCSVModal
          onClose={() => setShowUploadModal(false)}
          onUpload={(data) => {
            const count = store.importFromCSV(data);
            alert(`Successfully imported ${count} candidates`);
            setShowUploadModal(false);
          }}
        />
      )}
    </div>
  );
};

export default CandidatesPage;
