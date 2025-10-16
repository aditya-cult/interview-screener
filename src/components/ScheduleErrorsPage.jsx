import { useState } from 'react';
import { ClockIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import StatusBadge from './badges/StatusBadge';
import WhatsAppModal from './modals/WhatsAppModal';
import CallDoneModal from './modals/CallDoneModal';
import ScheduleCallModal from './modals/ScheduleCallModal';
import TakeActionModal from './modals/TakeActionModal';

const ScheduleErrorsPage = ({ store }) => {
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [modalType, setModalType] = useState(null);

  const candidates = store.getScheduleAndErrorCandidates();

  const openModal = (candidate, type) => {
    setSelectedCandidate(candidate);
    setModalType(type);
  };

  const closeModal = () => {
    setSelectedCandidate(null);
    setModalType(null);
  };

  const handleAICallStatusClick = (candidate) => {
    if (candidate.ai_call_status === 'Done') {
      openModal(candidate, 'callDone');
    } else if (candidate.ai_call_status === 'Scheduled') {
      openModal(candidate, 'scheduleCall');
    } else if (candidate.ai_call_status === 'Failed') {
      openModal(candidate, 'callFailed');
    } else {
      openModal(candidate, 'scheduleCall');
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <ClockIcon className="w-8 h-8 text-indigo-400" />
          <div>
            <h2 className="text-2xl font-bold text-white">Scheduled Calls & Errors</h2>
            <p className="text-sm text-gray-400 mt-1">
              Track scheduled calls and resolve messaging errors
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        {candidates.length === 0 ? (
          <div className="text-center py-12">
            <ExclamationTriangleIcon className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500">No scheduled calls or errors</p>
          </div>
        ) : (
          <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-800">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    WA Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    AI Call Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Scheduled Time
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {candidates.map((candidate) => (
                  <tr key={candidate.id} className="hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-white">{candidate.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-300">{candidate.phone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => openModal(candidate, 'whatsapp')}
                        className="hover:opacity-80 transition-opacity"
                      >
                        <StatusBadge status={candidate.wa_status === 'Confirmed' ? 'WA Confirmed' : candidate.wa_status === 'confirmation pending' ? 'WA Confirmation Pending' : 'WA Fail'} />
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleAICallStatusClick(candidate)}
                        className="hover:opacity-80 transition-opacity"
                      >
                        <StatusBadge status={
                          candidate.ai_call_status === 'Done' ? 'Call Done' :
                          candidate.ai_call_status === 'Scheduled' ? 'Call Scheduled' :
                          candidate.ai_call_status === '1st retry scheduled' ? '1st Retry Scheduled' :
                          candidate.ai_call_status === '2nd retry scheduled' ? '2nd Retry Scheduled' :
                          candidate.ai_call_status === '3rd retry scheduled' ? '3rd Retry Scheduled' :
                          candidate.ai_call_status === 'Failed' ? 'Call Failed' : '--'
                        } />
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-300">
                        {candidate.call_scheduled_at ? 
                          new Date(candidate.call_scheduled_at).toLocaleString() : 
                          '--'}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => openModal(candidate, 'takeAction')}
                        className="px-4 py-1.5 text-xs bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-indigo-600/20 font-semibold"
                      >
                        Take Action
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modals */}
      {modalType === 'whatsapp' && selectedCandidate && (
        <WhatsAppModal
          candidate={selectedCandidate}
          onClose={closeModal}
          store={store}
        />
      )}

      {modalType === 'callDone' && selectedCandidate && (
        <CallDoneModal
          candidate={selectedCandidate}
          onClose={closeModal}
          store={store}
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

      {modalType === 'runCall' && selectedCandidate && (
        <CallDoneModal
          candidate={selectedCandidate}
          onClose={closeModal}
          store={store}
          runCallFirst={true}
        />
      )}

      {modalType === 'takeAction' && selectedCandidate && (
        <TakeActionModal
          candidate={selectedCandidate}
          onClose={closeModal}
          store={store}
        />
      )}

      {modalType === 'callFailed' && selectedCandidate && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-lg p-6 max-w-md border border-gray-800">
            <h3 className="text-xl font-bold text-white mb-4">Call Failed</h3>
            <p className="text-gray-300 mb-4">
              The AI call attempt failed. This could be due to network issues or the candidate not answering.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={closeModal}
                className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg"
              >
                Close
              </button>
              <button
                onClick={() => {
                  store.scheduleCall(selectedCandidate.id, new Date(Date.now() + 3600000).toISOString());
                  closeModal();
                }}
                className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg"
              >
                Reschedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScheduleErrorsPage;
