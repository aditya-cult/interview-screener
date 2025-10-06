import { useState } from 'react';
import { useStore } from './hooks/useStore';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import CandidatesPage from './components/CandidatesPage';
import ScheduleErrorsPage from './components/ScheduleErrorsPage';
import HiredPage from './components/HiredPage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('candidates');
  const store = useStore();

  const handleReset = () => {
    store.reset();
  };

  // Calculate counts for sidebar badges
  const counts = {
    candidates: store.getCandidatesByTag('Select').length + 
                store.getCandidatesByTag('Maybe').length + 
                store.getCandidatesByTag('Reject').length,
    schedule: store.getScheduleAndErrorCandidates().length,
    hired: store.getHiredCandidates().length,
  };

  return (
    <div className="flex h-screen bg-gray-950 text-white">
      <Sidebar 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
        counts={counts}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar onReset={handleReset} />
        
        <div className="flex-1 overflow-hidden">
          {currentPage === 'candidates' && <CandidatesPage store={store} />}
          {currentPage === 'schedule' && <ScheduleErrorsPage store={store} />}
          {currentPage === 'hired' && <HiredPage store={store} />}
        </div>
      </div>
    </div>
  );
}

export default App;
