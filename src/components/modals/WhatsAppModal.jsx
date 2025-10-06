import { useState } from 'react';
import Modal from './Modal';
import { ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

const WhatsAppModal = ({ candidate, onClose, store }) => {
  const [selectedSlot, setSelectedSlot] = useState('');

  // Generate time slots for demo
  const timeSlots = [
    new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
    new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(), // Day after
    new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
  ];

  const getWAStatusColor = () => {
    if (candidate.wa_status === 'failed' || candidate.wa_status === 'WA Fail') {
      return 'bg-red-500/10 border-red-500/30 text-red-400';
    }
    if (candidate.wa_status === 'confirmation pending') {
      return 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400';
    }
    if (candidate.wa_status === 'Confirmed') {
      return 'bg-green-500/10 border-green-500/30 text-green-400';
    }
    return 'bg-gray-800 border-gray-700 text-gray-400';
  };

  const handleConfirmSlot = () => {
    if (!selectedSlot) {
      alert('Please select a time slot');
      return;
    }
    store.confirmTimeSlot(candidate.id, selectedSlot);
    onClose();
  };

  const handleRetry = () => {
    store.retryWhatsApp(candidate.id);
    setTimeout(() => {
      onClose();
    }, 500);
  };

  return (
    <Modal title="WhatsApp Status" onClose={onClose}>
      <div className="space-y-4">
        {/* Candidate Info */}
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">Candidate</p>
          <p className="text-white font-medium">{candidate.name}</p>
          <p className="text-sm text-gray-400">{candidate.phone}</p>
        </div>

        {/* Status Display */}
        <div className={`rounded-lg p-4 border ${getWAStatusColor()}`}>
          <div className="flex items-start space-x-3">
            <ChatBubbleLeftRightIcon className="w-6 h-6 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium mb-1">Current Status: {candidate.wa_status}</p>
              
              {(candidate.wa_status === 'failed' || candidate.wa_status === 'WA Fail') && (
                <div className="text-sm space-y-2">
                  <p>Last attempt failed. The message could not be delivered.</p>
                  <p className="text-xs opacity-75">
                    Last attempt: {new Date(candidate.audit_log?.[candidate.audit_log.length - 1]?.timestamp || Date.now()).toLocaleString()}
                  </p>
                </div>
              )}

              {candidate.wa_status === 'confirmation pending' && (
                <div className="text-sm">
                  <p>Waiting for candidate to confirm a time slot.</p>
                  <p className="text-xs opacity-75 mt-1">
                    Message sent: {new Date(candidate.audit_log?.[candidate.audit_log.length - 1]?.timestamp || Date.now()).toLocaleString()}
                  </p>
                </div>
              )}

              {candidate.wa_status === 'Confirmed' && (
                <div className="text-sm">
                  <p>Candidate has confirmed the call time.</p>
                  <p className="text-xs opacity-75 mt-1">
                    Scheduled for: {new Date(candidate.call_scheduled_at).toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Simulated Message Log */}
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <p className="text-sm font-medium text-gray-300 mb-3">Message Log</p>
          <div className="space-y-3">
            <div className="bg-gray-900 rounded p-3 text-sm">
              <p className="text-gray-400 text-xs mb-1">System → Candidate</p>
              <p className="text-gray-300">
                Hi {candidate.name}! We'd like to schedule an AI screening call for the Center Manager position at cult.fit. 
                Please select a convenient time slot.
              </p>
            </div>
            
            {candidate.wa_status === 'Confirmed' && (
              <div className="bg-gray-900 rounded p-3 text-sm">
                <p className="text-gray-400 text-xs mb-1">Candidate → System</p>
                <p className="text-gray-300">
                  Sure, I'm available for the call. Looking forward to it!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Actions based on status */}
        {(candidate.wa_status === 'failed' || candidate.wa_status === 'WA Fail') && (
          <button
            onClick={handleRetry}
            className="w-full px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg transition-colors"
          >
            Retry Sending Message
          </button>
        )}

        {candidate.wa_status === 'confirmation pending' && (
          <div>
            <p className="text-sm font-medium text-gray-300 mb-2">
              Simulate Candidate Confirmation
            </p>
            <div className="space-y-2">
              {timeSlots.map((slot, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSlot(slot)}
                  className={`w-full px-4 py-2 rounded-lg border-2 transition-all text-left ${
                    selectedSlot === slot
                      ? 'border-indigo-500 bg-indigo-500/10 text-white'
                      : 'border-gray-700 bg-gray-800 text-gray-300 hover:border-gray-600'
                  }`}
                >
                  {new Date(slot).toLocaleString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </button>
              ))}
            </div>
            <button
              onClick={handleConfirmSlot}
              disabled={!selectedSlot}
              className="w-full mt-3 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirm Time Slot
            </button>
          </div>
        )}

        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default WhatsAppModal;
