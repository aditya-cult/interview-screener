import { useState, useEffect, useRef } from 'react';
import Modal from './Modal';
import { PlayIcon, PauseIcon, SparklesIcon } from '@heroicons/react/24/solid';

const CallDoneModal = ({ candidate, onClose, store, runCallFirst = false }) => {
  const [callData, setCallData] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    if (runCallFirst && candidate.ai_call_status !== 'Done') {
      // Run the AI call simulation
      store.runAICall(candidate.id);
      // Get updated candidate data
      const updated = store.candidates.find(c => c.id === candidate.id);
      setCallData(updated);
    } else {
      setCallData(candidate);
    }
  }, []);

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration || 30); // Default 30s for demo
    }
  };

  const handleSeek = (e) => {
    const seekTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = seekTime;
      setCurrentTime(seekTime);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-400';
    if (score >= 5) return 'text-yellow-400';
    return 'text-red-400';
  };

  if (!callData || !callData.ai_score) {
    return (
      <Modal title="Processing Call..." onClose={onClose}>
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
          <p className="text-gray-400 mt-4">Running AI call simulation...</p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title="AI Call Results" onClose={onClose} size="lg">
      <div className="space-y-6">
        {/* Candidate Info */}
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <p className="text-sm text-gray-400 mb-1">Candidate</p>
          <p className="text-white font-medium text-lg">{callData.name}</p>
          <p className="text-sm text-gray-400">{callData.phone}</p>
        </div>

        {/* AI Score */}
        <div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg p-6 border border-indigo-500/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400 mb-1">AI Hire Score</p>
              <div className="flex items-center space-x-3">
                <span className={`text-4xl font-bold ${getScoreColor(callData.ai_score)}`}>
                  {callData.ai_score}
                </span>
                <span className="text-gray-500">/10</span>
              </div>
            </div>
            <SparklesIcon className="w-12 h-12 text-indigo-400" />
          </div>
          
          {/* Score Bar */}
          <div className="mt-4 bg-gray-900 rounded-full h-2 overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ${
                callData.ai_score >= 8 ? 'bg-green-500' :
                callData.ai_score >= 5 ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${callData.ai_score * 10}%` }}
            />
          </div>
        </div>

        {/* Audio Player */}
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <p className="text-sm font-medium text-gray-300 mb-3">Call Recording</p>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={handlePlayPause}
              className="w-10 h-10 flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 rounded-full transition-colors"
            >
              {isPlaying ? (
                <PauseIcon className="w-5 h-5 text-white" />
              ) : (
                <PlayIcon className="w-5 h-5 text-white ml-0.5" />
              )}
            </button>
            
            <div className="flex-1">
              <input
                type="range"
                min="0"
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration || 30)}</span>
              </div>
            </div>
          </div>

          <audio
            ref={audioRef}
            src={callData.audio_url}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setIsPlaying(false)}
          />

          <p className="text-xs text-gray-500 mt-2">
            Note: This is a simulated audio playback for demo purposes
          </p>
        </div>

        {/* Transcript */}
        <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
          <p className="text-sm font-medium text-gray-300 mb-3">Transcript</p>
          <div className="bg-gray-900 rounded p-3 text-sm text-gray-300 leading-relaxed">
            {callData.transcript || 'No transcript available'}
          </div>
        </div>

        {/* Audit Log */}
        {callData.audit_log && callData.audit_log.length > 0 && (
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <p className="text-sm font-medium text-gray-300 mb-3">Activity Log</p>
            <div className="space-y-2">
              {callData.audit_log.slice().reverse().map((log, idx) => (
                <div key={idx} className="flex justify-between items-start text-xs">
                  <span className="text-gray-400">{log.action}</span>
                  <span className="text-gray-500">{new Date(log.timestamp).toLocaleString()}</span>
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
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default CallDoneModal;
