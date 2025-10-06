import { useState } from 'react';
import Modal from './Modal';

const ScheduleCallModal = ({ candidate, onClose, onSchedule }) => {
  const [dateTime, setDateTime] = useState(
    candidate.call_scheduled_at || new Date().toISOString().slice(0, 16)
  );

  const handleSubmit = () => {
    if (!dateTime) {
      alert('Please select a date and time');
      return;
    }
    onSchedule(new Date(dateTime).toISOString());
  };

  return (
    <Modal title="Schedule AI Call" onClose={onClose}>
      <div className="space-y-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">Candidate</p>
          <p className="text-white font-medium">{candidate.name}</p>
          <p className="text-sm text-gray-400">{candidate.phone}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Schedule Date & Time
          </label>
          <input
            type="datetime-local"
            value={dateTime.slice(0, 16)}
            onChange={(e) => setDateTime(e.target.value)}
            className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-lg p-4">
          <p className="text-sm text-indigo-400">
            📞 The AI caller will automatically contact the candidate at the scheduled time.
          </p>
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
          >
            Schedule Call
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ScheduleCallModal;
