import { useState, useEffect } from 'react';
import { SEED_CANDIDATES, getNextId } from '../data/seed';

const STORAGE_KEY = 'ai_screener_candidates';

// Calculate AI score based on candidate attributes
export const calculateAIScore = (candidate) => {
  let score = 4; // base score
  
  // Vehicle bonus
  if (candidate.own_vehicle === 'Yes') score += 2;
  else if (candidate.own_vehicle === 'Maybe') score += 1;
  
  // Shift bonus
  if (candidate.split_shift === 'Yes') score += 2;
  else if (candidate.split_shift === 'Maybe') score += 1;
  
  // Add random variation for realism (±1)
  score += Math.random() > 0.5 ? 1 : 0;
  
  // Clamp between 0-10
  return Math.max(0, Math.min(10, score));
};

// Get score suggestion based on AI score
export const getScoreSuggestion = (score) => {
  if (score >= 8) return { tag: 'Select', reason: 'High score - Strong candidate' };
  if (score >= 5) return { tag: 'Maybe', reason: 'Moderate score - Needs review' };
  return { tag: 'Reject', reason: 'Low score - Not recommended' };
};

// Add audit log entry to candidate
const addAuditLog = (candidate, action) => {
  const log = candidate.audit_log || [];
  log.push({
    timestamp: new Date().toISOString(),
    action
  });
  // Keep only last 3 entries
  return log.slice(-3);
};

export const useStore = () => {
  const [candidates, setCandidates] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        console.error('Error parsing stored data:', e);
        return SEED_CANDIDATES;
      }
    }
    return SEED_CANDIDATES;
  });

  // Persist to localStorage whenever candidates change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(candidates));
  }, [candidates]);

  // Reset to seed data
  const reset = () => {
    setCandidates(SEED_CANDIDATES);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_CANDIDATES));
  };

  // Determine tag based on shift and vehicle answers
  // Select: both are YES, Maybe: both are YES or Maybe, Reject: any is NO
  const determineTag = (split_shift, own_vehicle) => {
    if (split_shift === 'Yes' && own_vehicle === 'Yes') return 'Select';
    if (split_shift === 'No' || own_vehicle === 'No') return 'Reject';
    return 'Maybe';
  };

  // Add new candidate
  const addCandidate = (candidateData) => {
    const tag = determineTag(candidateData.split_shift || '', candidateData.own_vehicle || '');
    const newCandidate = {
      id: getNextId(candidates),
      name: candidateData.name,
      phone: candidateData.phone,
      city: candidateData.city || '',
      area: candidateData.area || '',
      current_status: candidateData.current_status || '',
      education: candidateData.education || '',
      expected_compensation: candidateData.expected_compensation || '',
      notice_period: candidateData.notice_period || '',
      split_shift: candidateData.split_shift || '',
      own_vehicle: candidateData.own_vehicle || '',
      source: candidateData.source || 'Manual',
      tag,
      wa_status: '--',
      ai_call_status: '--',
      call_scheduled_at: '',
      audio_url: '',
      transcript: '',
      ai_score: null,
      hired_at: null,
      hired_note: '',
      gform_data: candidateData.gform_data || null,
      audit_log: [
        { timestamp: new Date().toISOString(), action: `Candidate added via ${candidateData.source || 'Manual'}` }
      ]
    };
    setCandidates([...candidates, newCandidate]);
    return newCandidate;
  };

  // Update candidate
  const updateCandidate = (id, updates, auditAction) => {
    setCandidates(candidates.map(c => {
      if (c.id === id) {
        const updated = { ...c, ...updates };
        if (auditAction) {
          updated.audit_log = addAuditLog(c, auditAction);
        }
        return updated;
      }
      return c;
    }));
  };

  // Change candidate tag
  const changeTag = (id, newTag, note = '') => {
    const candidate = candidates.find(c => c.id === id);
    if (!candidate) return;

    const updates = { tag: newTag };
    let auditAction = `Tag changed to ${newTag}`;

    if (newTag === 'Hired') {
      updates.hired_at = new Date().toISOString();
      updates.hired_note = note;
      auditAction = `Marked as Hired${note ? ': ' + note : ''}`;
    }

    updateCandidate(id, updates, auditAction);
  };

  // Send WhatsApp (simulated)
  const sendWhatsApp = (id) => {
    // 10% chance of failure for demo
    const failed = Math.random() < 0.1;
    const status = failed ? 'failed' : 'confirmation pending';
    updateCandidate(id, { wa_status: status }, `WhatsApp message ${failed ? 'failed' : 'sent'}`);
  };

  // Confirm time slot (simulated)
  const confirmTimeSlot = (id, timeSlot) => {
    updateCandidate(id, {
      wa_status: 'Confirmed',
      call_scheduled_at: timeSlot,
      ai_call_status: 'Scheduled'
    }, `Call scheduled for ${new Date(timeSlot).toLocaleString()}`);
  };

  // Run AI call (simulated)
  const runAICall = (id) => {
    const candidate = candidates.find(c => c.id === id);
    if (!candidate) return;

    const score = calculateAIScore(candidate);
    const transcripts = [
      "Candidate demonstrated good communication skills and understanding of the role requirements.",
      "Strong responses to situational questions. Shows enthusiasm for fitness industry.",
      "Basic answers provided. Needs more clarification on availability and responsibilities.",
      "Excellent articulation and clear interest in center management position.",
      "Candidate sounds confident; willing to work flexible hours."
    ];
    
    const transcript = transcripts[Math.floor(Math.random() * transcripts.length)];
    const audioFiles = ['/audio/rahul.mp3', '/audio/priya.mp3'];
    const audio = audioFiles[Math.floor(Math.random() * audioFiles.length)];

    updateCandidate(id, {
      ai_call_status: 'Done',
      ai_score: score,
      audio_url: audio,
      transcript: transcript
    }, `AI call completed - Score: ${score}`);

    return { score, suggestion: getScoreSuggestion(score) };
  };

  // Schedule call manually
  const scheduleCall = (id, dateTime) => {
    updateCandidate(id, {
      call_scheduled_at: dateTime,
      ai_call_status: 'Scheduled'
    }, `Call scheduled for ${new Date(dateTime).toLocaleString()}`);
  };

  // Import from CSV
  const importFromCSV = (csvData) => {
    const imported = [];
    csvData.forEach(row => {
      const tag = determineTag(row.split_shift || '', row.own_vehicle || '');
      const candidate = {
        id: getNextId([...candidates, ...imported]),
        name: row.name,
        phone: row.phone,
        split_shift: row.split_shift || '',
        own_vehicle: row.own_vehicle || '',
        source: row.source || 'CSV',
        tag,
        wa_status: row.wa_status || '--',
        ai_call_status: row.ai_call_status || '--',
        call_scheduled_at: row.call_scheduled_at || '',
        audio_url: row.audio_url || '',
        transcript: row.transcript || '',
        ai_score: row.ai_score ? parseInt(row.ai_score) : null,
        hired_at: null,
        hired_note: '',
        gform_data: row.gform_data || null,
        audit_log: [
          { timestamp: new Date().toISOString(), action: 'Candidate imported from CSV' }
        ]
      };
      imported.push(candidate);
    });
    setCandidates([...candidates, ...imported]);
    return imported.length;
  };

  // Retry WhatsApp
  const retryWhatsApp = (id) => {
    const failed = Math.random() < 0.1;
    const status = failed ? 'failed' : 'confirmation pending';
    updateCandidate(id, { wa_status: status }, `WhatsApp retry ${failed ? 'failed' : 'successful'}`);
  };

  // Get candidates by tag (excluding Hired, only show Call Done status)
  const getCandidatesByTag = (tag) => {
    return candidates.filter(c => 
      c.tag === tag && 
      !c.hired_at && 
      c.ai_call_status === 'Done'
    );
  };

  // Get hired candidates
  const getHiredCandidates = () => {
    return candidates.filter(c => c.hired_at);
  };

  // Get candidates with schedule or errors (all non-"Done" statuses, excluding Hired)
  const getScheduleAndErrorCandidates = () => {
    return candidates.filter(c => 
      !c.hired_at &&
      c.ai_call_status !== 'Done'
    );
  };

  return {
    candidates,
    reset,
    addCandidate,
    updateCandidate,
    changeTag,
    sendWhatsApp,
    confirmTimeSlot,
    runAICall,
    scheduleCall,
    importFromCSV,
    retryWhatsApp,
    getCandidatesByTag,
    getHiredCandidates,
    getScheduleAndErrorCandidates
  };
};
