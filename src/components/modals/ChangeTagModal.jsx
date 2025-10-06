import { useState } from 'react';
import Modal from './Modal';
import TagBadge from '../badges/TagBadge';

const ChangeTagModal = ({ candidate, onClose, onChangeTag }) => {
  const [selectedTag, setSelectedTag] = useState(candidate.tag);
  const [note, setNote] = useState('');

  const tags = ['Select', 'Maybe', 'Reject', 'Hired'];

  const handleSubmit = () => {
    if (selectedTag === 'Hired' && !note.trim()) {
      const confirmed = window.confirm('No note added. Continue without a note?');
      if (!confirmed) return;
    }
    onChangeTag(selectedTag, note);
  };

  return (
    <Modal title="Change Candidate Tag" onClose={onClose}>
      <div className="space-y-4">
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">Candidate</p>
          <p className="text-white font-medium">{candidate.name}</p>
          <p className="text-sm text-gray-400">{candidate.phone}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-3">
            Select New Tag
          </label>
          <div className="grid grid-cols-2 gap-3">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  selectedTag === tag
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                }`}
              >
                <TagBadge tag={tag} />
              </button>
            ))}
          </div>
        </div>

        {selectedTag === 'Hired' && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Note (Optional)
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 h-24 resize-none"
              placeholder="Add a note about this hire..."
            />
          </div>
        )}

        {/* Audit Log */}
        {candidate.audit_log && candidate.audit_log.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Recent Activity
            </label>
            <div className="bg-gray-800 rounded-lg p-3 space-y-2 border border-gray-700">
              {candidate.audit_log.slice().reverse().map((log, idx) => (
                <div key={idx} className="text-xs">
                  <span className="text-gray-500">
                    {new Date(log.timestamp).toLocaleString()}
                  </span>
                  <p className="text-gray-300 mt-1">{log.action}</p>
                </div>
              ))}
            </div>
          </div>
        )}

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
            Update Tag
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ChangeTagModal;
