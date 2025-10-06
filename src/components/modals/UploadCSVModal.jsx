import { useState } from 'react';
import { ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import Modal from './Modal';

const UploadCSVModal = ({ onClose, onUpload }) => {
  const [file, setFile] = useState(null);

  const handleDownloadSample = () => {
    window.open('/sample_candidates.csv', '_blank');
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const parseCSV = (text) => {
    const lines = text.split('\n').filter(line => line.trim());
    const headers = lines[0].split(',').map(h => h.trim());
    const data = [];

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
      const row = {};
      headers.forEach((header, index) => {
        row[header] = values[index] || '';
      });
      if (row.name && row.phone) {
        data.push(row);
      }
    }

    return data;
  };

  const handleUpload = () => {
    if (!file) {
      alert('Please select a file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const csvData = parseCSV(e.target.result);
        if (csvData.length === 0) {
          alert('No valid candidates found in CSV');
          return;
        }
        onUpload(csvData);
      } catch (error) {
        alert('Error parsing CSV: ' + error.message);
      }
    };
    reader.readAsText(file);
  };

  return (
    <Modal title="Upload CSV" onClose={onClose}>
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <p className="text-sm text-gray-400 flex-1">
            Upload a CSV file with candidate information. The file should include at least name and phone columns.
          </p>
          <button
            onClick={handleDownloadSample}
            className="flex items-center space-x-2 px-3 py-1.5 bg-gray-800/80 hover:bg-gray-700 text-gray-300 hover:text-white rounded-lg transition-all duration-200 border border-gray-700/50 hover:border-gray-600 ml-3"
          >
            <ArrowDownTrayIcon className="w-4 h-4" />
            <span className="text-xs font-medium">Sample CSV</span>
          </button>
        </div>

        <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-gray-600 transition-colors">
          <input
            type="file"
            accept=".csv"
            onChange={handleFileChange}
            className="hidden"
            id="csv-upload"
          />
          <label htmlFor="csv-upload" className="cursor-pointer">
            <div className="text-gray-400">
              {file ? (
                <p className="text-white font-medium">{file.name}</p>
              ) : (
                <>
                  <p className="text-sm mb-2">Click to select CSV file</p>
                  <p className="text-xs">or drag and drop</p>
                </>
              )}
            </div>
          </label>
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
            onClick={handleUpload}
            disabled={!file}
            className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Upload
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default UploadCSVModal;
