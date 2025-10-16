import { useState } from 'react';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import TagBadge from './badges/TagBadge';
import StatusBadge from './badges/StatusBadge';
import ChangeTagModal from './modals/ChangeTagModal';
import ScheduleCallModal from './modals/ScheduleCallModal';
import CallDoneModal from './modals/CallDoneModal';
import WhatsAppModal from './modals/WhatsAppModal';
import CandidateDetailModal from './modals/CandidateDetailModal';

const CandidateTable = ({ candidates, store, activeTab }) => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [modalType, setModalType] = useState(null);

  const openModal = (candidate, type) => {
    setSelectedCandidate(candidate);
    setModalType(type);
  };

  const closeModal = () => {
    setSelectedCandidate(null);
    setModalType(null);
  };

  const getStatusDisplay = (candidate) => {
    if (candidate.ai_call_status === 'Done') return 'Call Done';
    if (candidate.ai_call_status === 'Scheduled') return 'Call Scheduled';
    if (candidate.wa_status === 'Confirmed') return 'WA Confirmed';
    if (candidate.wa_status === 'confirmation pending') return 'WA Confirmation Pending';
    if (candidate.wa_status === 'failed' || candidate.wa_status === 'WA Fail') return 'WA Fail';
    return '--';
  };

  const handleStatusClick = (candidate) => {
    const status = candidate.ai_call_status;
    if (status === 'Done') {
      openModal(candidate, 'callDone');
    } else if (status === 'Scheduled') {
      openModal(candidate, 'scheduleCall');
    } else if (candidate.wa_status === 'failed' || candidate.wa_status === 'WA Fail') {
      openModal(candidate, 'whatsapp');
    } else if (candidate.wa_status === 'confirmation pending') {
      openModal(candidate, 'whatsapp');
    }
  };

  const handleTriggerCall = (candidate) => {
    // This will trigger WhatsApp and AI call
    store.sendWhatsApp(candidate.id);
  };

  return (
    <>
      <div className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-xl border border-gray-800/50 overflow-hidden shadow-2xl">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-gray-800 to-gray-850">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                Phone
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                Split Shift
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                Own Vehicle
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                AI Score
              </th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-300 uppercase tracking-wider">
                Source
              </th>
              {activeTab === 'Reject' ? (
                <th className="px-6 py-4 text-center text-xs font-bold text-gray-300 uppercase tracking-wider">
                  Trigger Call
                </th>
              ) : (
                <th className="px-6 py-4 text-center text-xs font-bold text-gray-300 uppercase tracking-wider">
                  Next Round?
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {candidates.map((candidate) => (
              <tr key={candidate.id} className="hover:bg-gray-800/30 transition-all duration-150 group">
                <td className="px-6 py-4 whitespace-nowrap">
                  <button 
                    onClick={() => openModal(candidate, 'detail')}
                    className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors hover:underline"
                  >
                    {candidate.name}
                  </button>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300 font-mono">{candidate.phone}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300">{candidate.split_shift || '--'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-300">{candidate.own_vehicle || '--'}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {candidate.ai_score !== null ? (
                    <div className={`text-sm font-bold ${
                      candidate.ai_score >= 8 ? 'text-green-400' :
                      candidate.ai_score >= 5 ? 'text-yellow-400' :
                      'text-red-400'
                    }`}>
                      {candidate.ai_score}/10
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500">--</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-400 font-medium">{candidate.source}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {activeTab === 'Reject' ? (
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => handleTriggerCall(candidate)}
                        className="px-3 py-1.5 text-xs bg-transparent border border-indigo-500/60 hover:border-indigo-400 text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10 rounded-lg transition-all transform hover:scale-105 font-medium"
                      >
                        Trigger
                      </button>
                      <div className="relative group">
                        <InformationCircleIcon className="w-4 h-4 text-gray-400 hover:text-gray-300 cursor-help" />
                        <div className="absolute bottom-full right-0 mb-2 w-72 px-3 py-2 bg-gray-800 text-white text-xs rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 border border-gray-700 whitespace-normal">
                          This will trigger a WhatsApp message and subsequently an AI call for this person
                          <div className="absolute top-full right-4 -mt-1 w-2 h-2 bg-gray-800 border-r border-b border-gray-700 transform rotate-45"></div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => store.changeTag(candidate.id, 'Hired')}
                      className="px-3 py-1.5 text-xs bg-transparent border border-green-500/60 hover:border-green-400 text-green-400 hover:text-green-300 hover:bg-green-500/10 rounded-lg transition-all transform hover:scale-105 font-medium"
                    >
                      Move
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      {modalType === 'changeTag' && selectedCandidate && (
        <ChangeTagModal
          candidate={selectedCandidate}
          onClose={closeModal}
          onChangeTag={(newTag, note) => {
            store.changeTag(selectedCandidate.id, newTag, note);
            closeModal();
          }}
        />
      )}

      {modalType === 'scheduleCall' && selectedCandidate && (
        <ScheduleCallModal
          candidate={selectedCandidate}
          onClose={closeModal}
          onSchedule={(dateTime) => {
            store.scheduleCall(selectedCandidate.id, dateTime);
            closeModal();
          }}
        />
      )}

      {modalType === 'callDone' && selectedCandidate && (
        <CallDoneModal
          candidate={selectedCandidate}
          onClose={closeModal}
          store={store}
        />
      )}

      {modalType === 'whatsapp' && selectedCandidate && (
        <WhatsAppModal
          candidate={selectedCandidate}
          onClose={closeModal}
          store={store}
        />
      )}

      {modalType === 'runCall' && selectedCandidate && (
        <CallDoneModal
          candidate={selectedCandidate}
          onClose={closeModal}
          store={store}
          runCallFirst={true}
        />
      )}

      {modalType === 'detail' && selectedCandidate && (
        <CandidateDetailModal
          candidate={selectedCandidate}
          onClose={closeModal}
        />
      )}
    </>
  );
};

export default CandidateTable;
