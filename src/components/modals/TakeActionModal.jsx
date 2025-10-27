import { useState } from 'react';
import { 
  PhoneIcon, 
  UserIcon,
  CalendarIcon,
  TagIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import Modal from './Modal';
import TagBadge from '../badges/TagBadge';
import StatusBadge from '../badges/StatusBadge';

const TakeActionModal = ({ candidate, onClose, store }) => {
  const [name, setName] = useState(candidate.name);
  const [phone, setPhone] = useState(candidate.phone);
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    if (name.trim() && phone.trim()) {
      store.updateCandidate(
        candidate.id, 
        { name: name.trim(), phone: phone.trim() },
        `Updated contact info: ${name.trim()}, ${phone.trim()}`
      );
      setIsEditing(false);
    }
  };

  const handleSendWA = () => {
    store.sendWhatsApp(candidate.id);
    onClose();
  };

  const handleScheduleCall = () => {
    // Simple inline scheduling
    const datetime = prompt('Enter date/time for call (YYYY-MM-DD HH:MM):');
    if (datetime) {
      try {
        const dateObj = new Date(datetime);
        if (!isNaN(dateObj.getTime())) {
          store.scheduleCall(candidate.id, dateObj.toISOString());
          onClose();
        } else {
          alert('Invalid date format');
        }
      } catch (e) {
        alert('Invalid date format');
      }
    }
  };

  const handleRetryWA = () => {
    store.retryWhatsApp(candidate.id);
    onClose();
  };

  const handleRunCall = () => {
    store.runAICall(candidate.id);
    onClose();
  };

  const formatDate = (dateString) => {
    if (!dateString) return '--';
    return new Date(dateString).toLocaleString();
  };

  return (
    <Modal title="Take Action" onClose={onClose}>
      <div className="space-y-6">
        {/* Contact Information - Editable */}
        <div className="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide">Contact Info</h3>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
              >
                Edit
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    setName(candidate.name);
                    setPhone(candidate.phone);
                    setIsEditing(false);
                  }}
                  className="text-xs text-gray-400 hover:text-gray-300 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="text-xs text-green-400 hover:text-green-300 font-medium"
                >
                  Save
                </button>
              </div>
            )}
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <UserIcon className="w-5 h-5 text-gray-500" />
              {isEditing ? (
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Name"
                />
              ) : (
                <span className="text-sm text-white font-medium">{candidate.name}</span>
              )}
            </div>
            
            <div className="flex items-center space-x-3">
              <PhoneIcon className="w-5 h-5 text-gray-500" />
              {isEditing ? (
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Phone"
                />
              ) : (
                <span className="text-sm text-gray-300 font-mono">{candidate.phone}</span>
              )}
            </div>
          </div>
        </div>

        {/* Candidate Details */}
        <div className="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Details</h3>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-gray-500 mb-1">City</p>
              <p className="text-sm text-white font-medium">{candidate.city || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Area</p>
              <p className="text-sm text-white font-medium">{candidate.area || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Current Status</p>
              <p className="text-sm text-white font-medium">{candidate.current_status || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Education</p>
              <p className="text-sm text-white font-medium">{candidate.education || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Expected Salary</p>
              <p className="text-sm text-white font-medium">{candidate.expected_compensation || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Notice Period</p>
              <p className="text-sm text-white font-medium">{candidate.notice_period || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Split Shift</p>
              <p className="text-sm text-white font-medium">{candidate.split_shift || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Own Vehicle</p>
              <p className="text-sm text-white font-medium">{candidate.own_vehicle || '--'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Source</p>
              <p className="text-sm text-gray-300">{candidate.source}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Tag</p>
              <TagBadge tag={candidate.tag} />
            </div>
          </div>
        </div>

        {/* Status Information */}
        <div className="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50">
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">WhatsApp</span>
              <StatusBadge status={candidate.wa_status || '--'} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">AI Call</span>
              <StatusBadge status={candidate.ai_call_status || '--'} />
            </div>
            {candidate.call_scheduled_at && (
              <div className="flex items-start space-x-2 pt-2 border-t border-gray-700/50">
                <CalendarIcon className="w-4 h-4 text-gray-500 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Scheduled For</p>
                  <p className="text-sm text-white font-medium">{formatDate(candidate.call_scheduled_at)}</p>
                </div>
              </div>
            )}
            {candidate.ai_score !== null && (
              <div className="flex items-center justify-between pt-2 border-t border-gray-700/50">
                <span className="text-xs text-gray-500">AI Score</span>
                <span className={`text-sm font-bold ${
                  candidate.ai_score >= 8 ? 'text-green-400' :
                  candidate.ai_score >= 5 ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {candidate.ai_score}/10
                </span>
              </div>
            )}
          </div>
        </div>

        {/* GForm Data if available */}
        {candidate.gform_data && (
          <div className="bg-gray-800/40 rounded-lg p-4 border border-gray-700/50">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">GForm Submission</h3>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-500">Experience:</span>
                <span className="text-white ml-2">{candidate.gform_data.experience}</span>
              </div>
              <div>
                <span className="text-gray-500">Why cultfit.in:</span>
                <span className="text-white ml-2">{candidate.gform_data.why_cultfit}</span>
              </div>
              <div>
                <span className="text-gray-500">Availability:</span>
                <span className="text-white ml-2">{candidate.gform_data.availability}</span>
              </div>
              <div>
                <span className="text-gray-500">Submitted:</span>
                <span className="text-white ml-2">{formatDate(candidate.gform_data.submitted_at)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-700/50">
          {candidate.wa_status === '--' && (
            <button
              onClick={handleSendWA}
              className="flex-1 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-all font-medium"
            >
              Send WhatsApp
            </button>
          )}
          
          {(candidate.wa_status === 'failed' || candidate.wa_status === 'WA Fail') && (
            <button
              onClick={handleRetryWA}
              className="flex-1 px-4 py-2.5 bg-yellow-600 hover:bg-yellow-500 text-white rounded-lg transition-all font-medium"
            >
              Retry WhatsApp
            </button>
          )}
          
          {candidate.wa_status === 'Confirmed' && candidate.ai_call_status !== 'Scheduled' && candidate.ai_call_status !== 'Done' && (
            <button
              onClick={handleScheduleCall}
              className="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all font-medium"
            >
              Schedule Call
            </button>
          )}
          
          {candidate.ai_call_status === 'Scheduled' && (
            <button
              onClick={handleRunCall}
              className="flex-1 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all font-medium"
            >
              Run AI Call
            </button>
          )}
          
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-all font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default TakeActionModal;
