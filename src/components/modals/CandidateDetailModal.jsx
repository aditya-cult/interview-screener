import { useState } from 'react';
import { 
  DocumentTextIcon, 
  PhoneIcon,
  PlayIcon,
  PauseIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import Modal from './Modal';

const CandidateDetailModal = ({ candidate, onClose }) => {
  const [activeTab, setActiveTab] = useState(candidate.gform_data ? 'gform' : 'ai-call');

  const formatDate = (dateString) => {
    if (!dateString) return '--';
    return new Date(dateString).toLocaleString();
  };

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-400';
    if (score >= 5) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <Modal title={candidate.name} onClose={onClose} size="lg">
      <div className="space-y-6">
        {/* Candidate Header Info */}
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Phone</p>
              <p className="text-sm text-white font-mono">{candidate.phone}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Source</p>
              <p className="text-sm text-gray-300">{candidate.source}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">City</p>
              <p className="text-sm text-white">{candidate.city || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Area</p>
              <p className="text-sm text-white">{candidate.area || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Current Status</p>
              <p className="text-sm text-white">{candidate.current_status || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Education</p>
              <p className="text-sm text-white">{candidate.education || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Expected Compensation</p>
              <p className="text-sm text-white">{candidate.expected_compensation || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Notice Period</p>
              <p className="text-sm text-white">{candidate.notice_period || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Split Shift</p>
              <p className="text-sm text-white">{candidate.split_shift || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Own Vehicle</p>
              <p className="text-sm text-white">{candidate.own_vehicle || '--'}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 border-b border-gray-700">
          {candidate.gform_data && (
            <button
              onClick={() => setActiveTab('gform')}
              className={`px-4 py-2 text-sm font-medium transition-all ${
                activeTab === 'gform'
                  ? 'text-indigo-400 border-b-2 border-indigo-400'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <DocumentTextIcon className="w-4 h-4" />
                <span>GForm Data</span>
              </div>
            </button>
          )}
          {candidate.ai_call_status === 'Done' && candidate.ai_score && (
            <button
              onClick={() => setActiveTab('ai-call')}
              className={`px-4 py-2 text-sm font-medium transition-all ${
                activeTab === 'ai-call'
                  ? 'text-indigo-400 border-b-2 border-indigo-400'
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <PhoneIcon className="w-4 h-4" />
                <span>AI Call Data</span>
              </div>
            </button>
          )}
        </div>

        {/* Tab Content */}
        <div className="min-h-[300px]">
          {activeTab === 'gform' && candidate.gform_data && (
            <div className="space-y-4">
              <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">Form Responses</h4>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Experience</p>
                    <p className="text-sm text-white">{candidate.gform_data.experience}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Why cult.fit?</p>
                    <p className="text-sm text-white leading-relaxed">{candidate.gform_data.why_cultfit}</p>
                  </div>
                  
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Availability</p>
                    <p className="text-sm text-white">{candidate.gform_data.availability}</p>
                  </div>
                  
                  <div className="pt-3 border-t border-gray-700/50">
                    <p className="text-xs text-gray-500 mb-1">Submitted At</p>
                    <p className="text-sm text-gray-300">{formatDate(candidate.gform_data.submitted_at)}</p>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <p className="text-xs text-blue-400 font-medium mb-2">📝 Application Source</p>
                <p className="text-sm text-gray-300">
                  This candidate applied through the Google Form application process.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'ai-call' && candidate.ai_score && (
            <div className="space-y-4">
              {/* AI Score Card */}
              <div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg p-5 border border-indigo-500/30">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">AI Hire Score</p>
                    <div className="flex items-center space-x-3">
                      <span className={`text-3xl font-bold ${getScoreColor(candidate.ai_score)}`}>
                        {candidate.ai_score}
                      </span>
                      <span className="text-gray-500">/10</span>
                    </div>
                  </div>
                  <SparklesIcon className="w-10 h-10 text-indigo-400" />
                </div>
                
                {/* Score Bar */}
                <div className="bg-gray-900 rounded-full h-2 overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-1000 ${
                      candidate.ai_score >= 8 ? 'bg-green-500' :
                      candidate.ai_score >= 5 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${candidate.ai_score * 10}%` }}
                  />
                </div>
              </div>

              {/* Call Info */}
              <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">Call Information</h4>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">Status</span>
                    <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full font-medium">
                      Completed
                    </span>
                  </div>
                  
                  {candidate.call_scheduled_at && (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">Call Time</span>
                      <span className="text-sm text-white">{formatDate(candidate.call_scheduled_at)}</span>
                    </div>
                  )}
                  
                  {candidate.audio_url && (
                    <div className="pt-2 border-t border-gray-700/50">
                      <p className="text-xs text-gray-500 mb-2">Recording Available</p>
                      <div className="flex items-center space-x-2">
                        <PlayIcon className="w-4 h-4 text-indigo-400" />
                        <span className="text-xs text-gray-400">Click "View Full Details" to play recording</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Transcript */}
              {candidate.transcript && (
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                  <h4 className="text-sm font-semibold text-gray-300 mb-3">Call Transcript</h4>
                  <div className="bg-gray-900/80 rounded-lg p-3 max-h-64 overflow-y-auto">
                    <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                      {candidate.transcript}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Empty state */}
          {!candidate.gform_data && (!candidate.ai_score || candidate.ai_call_status !== 'Done') && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-sm">No data available for this candidate yet.</p>
              <p className="text-gray-600 text-xs mt-2">
                {!candidate.gform_data && "No GForm submission found."}
                {!candidate.ai_score && " AI call not completed."}
              </p>
            </div>
          )}
        </div>

        {/* Activity Log */}
        {candidate.audit_log && candidate.audit_log.length > 0 && (
          <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
            <h4 className="text-sm font-semibold text-gray-300 mb-3">Recent Activity</h4>
            <div className="space-y-2">
              {candidate.audit_log.slice().reverse().map((log, idx) => (
                <div key={idx} className="flex justify-between items-start text-xs">
                  <span className="text-gray-400">{log.action}</span>
                  <span className="text-gray-500 ml-4">{formatDate(log.timestamp)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Close Button */}
        <div className="pt-4">
          <button
            onClick={onClose}
            className="w-full px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default CandidateDetailModal;
