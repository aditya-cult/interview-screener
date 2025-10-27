// Generate realistic AI call transcripts
const transcripts = {
  t1: (name) => `AI: Hello ${name}, thank you for applying to the Center Manager position at cultfit.in. Can you tell me about your experience managing fitness centers?\n\nCandidate: Yes, I have 3 years of experience managing a gym with 200+ members. I've handled staff scheduling, customer service, and daily operations.\n\nAI: That's great. Are you comfortable working split shifts?\n\nCandidate: Absolutely, I understand the fitness industry requires flexibility, especially during peak hours.\n\nAI: Perfect. How do you handle conflict resolution with staff or members?\n\nCandidate: I believe in open communication and addressing issues promptly. I always listen to both sides before making decisions.`,
  
  t2: (name) => `AI: Hi ${name}, I'm calling regarding your application for Center Manager at cultfit.in. Tell me about your leadership style.\n\nCandidate: I'm a hands-on leader who believes in leading by example. I like to work alongside my team while maintaining clear accountability.\n\nAI: Good. What's your experience with fitness equipment maintenance?\n\nCandidate: I've managed equipment schedules and coordinated with vendors for maintenance. Safety is always my top priority.\n\nAI: How would you handle a situation where membership is declining?\n\nCandidate: I'd analyze the data, gather member feedback, and create targeted retention campaigns. Maybe introduce new classes or improve existing services.`,
  
  t3: (name) => `AI: Hello ${name}, thanks for your time. Can you describe your experience in the fitness industry?\n\nCandidate: I've worked in fitness for 5 years, starting as a trainer and moving into operations. I love helping people achieve their health goals.\n\nAI: Excellent. How do you motivate a team during busy periods?\n\nCandidate: I focus on recognizing good work, maintaining positive energy, and ensuring everyone takes proper breaks. Team morale directly impacts member experience.\n\nAI: What's your approach to meeting sales targets?\n\nCandidate: I believe in consultative selling - understanding member needs and showing how our services can help them. Numbers follow when we genuinely help people.`,
  
  t4: (name) => `AI: Hi ${name}, I'm reaching out about the Center Manager role. What interests you about cultfit.in?\n\nCandidate: I've been following cultfit.in's growth and I love the brand's energy. The combination of fitness, sports, and mindfulness really resonates with me.\n\nAI: That's great to hear. How do you ensure high standards of cleanliness and safety?\n\nCandidate: Daily checklists, regular audits, and empowering staff to report issues immediately. I also walk the floor multiple times daily.\n\nAI: How comfortable are you with managing budgets and expenses?\n\nCandidate: Very comfortable. I've managed center P&L and consistently maintained costs within 5% of budget.`,
  
  t5: (name) => `AI: Hello ${name}, thank you for applying. Can you tell me about a challenging situation you've handled?\n\nCandidate: Sure, we once had a major equipment breakdown during peak hours. I quickly set up alternative workout stations, communicated with affected members, and expedited repairs.\n\nAI: Good problem-solving. How do you balance administrative work with floor presence?\n\nCandidate: I dedicate mornings to admin tasks and afternoons to being visible on the floor. Flexibility is key - if members need me, admin work can wait.\n\nAI: What's your experience with hiring and training?\n\nCandidate: I've hired and trained over 20 staff members. I focus on cultural fit and attitude - skills can be taught, but attitude is harder to change.`
};

const getTranscript = (name, index) => {
  const keys = Object.keys(transcripts);
  const key = keys[index % keys.length];
  return transcripts[key](name);
};

// Helper arrays for generating dummy data
const cities = ['Bangalore', 'Mumbai', 'Delhi', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Gurgaon'];
const bangaloreAreas = ['Koramangala', 'Indiranagar', 'Whitefield', 'HSR Layout', 'Marathahalli', 'Jayanagar'];
const mumbaiAreas = ['Bandra', 'Andheri', 'Powai', 'Goregaon', 'Malad', 'Thane'];
const delhiAreas = ['Connaught Place', 'Saket', 'Dwarka', 'Rohini', 'Lajpat Nagar'];
const puneAreas = ['Koregaon Park', 'Hinjewadi', 'Viman Nagar', 'Kharadi', 'Aundh'];
const areaMap = {
  'Bangalore': bangaloreAreas,
  'Mumbai': mumbaiAreas,
  'Delhi': delhiAreas,
  'Pune': puneAreas,
  'Hyderabad': ['Madhapur', 'Gachibowli', 'Hitech City', 'Jubilee Hills'],
  'Chennai': ['T Nagar', 'Anna Nagar', 'Velachery', 'Adyar'],
  'Kolkata': ['Salt Lake', 'Park Street', 'Ballygunge', 'New Town'],
  'Gurgaon': ['DLF Phase 1', 'Cyber City', 'Sohna Road', 'Golf Course Road']
};
const currentStatuses = ['Working', 'Studying', 'Between Jobs', 'Working'];
const educationLevels = ['B.Com', 'MBA', 'BBA', 'B.Sc', 'M.Com', 'BA', 'B.Tech', '12th Pass'];
const noticePeriods = ['<1 month', '1-2 months', '3 months or more', 'Immediate'];

// Base candidate template
const createCandidate = (id, name, phone, shift, vehicle, source, callStatus, scoreVal, gform, profileData) => {
  // Determine tag: Select=both YES, Maybe=both YES/Maybe, Reject=any NO
  let tag = 'Maybe';
  if (shift === 'Yes' && vehicle === 'Yes') tag = 'Select';
  else if (shift === 'No' || vehicle === 'No') tag = 'Reject';
  
  const hasGform = source === 'Form';
  const isDone = callStatus === 'Done';
  const isScheduled = callStatus === 'Scheduled';
  const isPending = callStatus === 'Pending';
  const isRetry1 = callStatus === '1st Retry';
  const isRetry2 = callStatus === '2nd Retry';
  const isRetry3 = callStatus === '3rd Retry';
  const isFailed = callStatus === 'Failed';
  
  let wa_status = '--';
  let ai_call_status = '--';
  let call_scheduled_at = '';
  let audio_url = '';
  let transcript = '';
  let ai_score = null;
  
  if (isDone) {
    wa_status = 'Confirmed';
    ai_call_status = 'Done';
    call_scheduled_at = new Date(Date.now() - Math.random() * 5 * 24 * 60 * 60 * 1000).toISOString();
    audio_url = Math.random() > 0.5 ? '/audio/rahul.mp3' : '/audio/priya.mp3';
    transcript = getTranscript(name, id);
    ai_score = scoreVal;
  } else if (isScheduled) {
    wa_status = 'Confirmed';
    ai_call_status = 'Scheduled';
    call_scheduled_at = new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString();
  } else if (isRetry1) {
    wa_status = 'Confirmed';
    ai_call_status = '1st retry scheduled';
    call_scheduled_at = new Date(Date.now() + Math.random() * 2 * 24 * 60 * 60 * 1000).toISOString();
  } else if (isRetry2) {
    wa_status = 'Confirmed';
    ai_call_status = '2nd retry scheduled';
    call_scheduled_at = new Date(Date.now() + Math.random() * 3 * 24 * 60 * 60 * 1000).toISOString();
  } else if (isRetry3) {
    wa_status = 'Confirmed';
    ai_call_status = '3rd retry scheduled';
    call_scheduled_at = new Date(Date.now() + Math.random() * 4 * 24 * 60 * 60 * 1000).toISOString();
  } else if (isFailed) {
    wa_status = 'Confirmed';
    ai_call_status = 'Failed';
    call_scheduled_at = new Date(Date.now() - Math.random() * 2 * 24 * 60 * 60 * 1000).toISOString();
  } else if (isPending) {
    wa_status = 'confirmation pending';
  } else if (Math.random() > 0.7) {
    wa_status = 'failed';
  }
  
  // Generate profile data
  const city = profileData?.city || cities[id % cities.length];
  const areas = areaMap[city] || bangaloreAreas;
  const area = profileData?.area || areas[id % areas.length];
  
  return {
    id,
    name,
    phone,
    city,
    area,
    current_status: profileData?.status || currentStatuses[id % currentStatuses.length],
    education: profileData?.education || educationLevels[id % educationLevels.length],
    expected_compensation: profileData?.compensation || `${Math.floor(Math.random() * 20 + 25)}k`,
    notice_period: profileData?.notice || noticePeriods[id % noticePeriods.length],
    split_shift: shift,
    own_vehicle: vehicle,
    source,
    tag,
    wa_status,
    ai_call_status,
    call_scheduled_at,
    audio_url,
    transcript,
    ai_score,
    hired_at: null,
    hired_note: "",
    gform_data: hasGform ? {
      experience: gform?.exp || `${Math.floor(Math.random() * 8) + 1} years`,
      why_cultfit: gform?.why || "Passionate about fitness and cultfit.in brand",
      availability: gform?.avail || (Math.random() > 0.5 ? "Immediate" : "2 weeks notice"),
      submitted_at: new Date(Date.now() - Math.random() * 10 * 24 * 60 * 60 * 1000).toISOString()
    } : null,
    audit_log: [
      { timestamp: new Date(Date.now() - Math.random() * 10 * 24 * 60 * 60 * 1000).toISOString(), action: source === 'Form' ? 'GForm submitted' : 'Added manually' },
      ...(isDone ? [{ timestamp: call_scheduled_at, action: `AI call completed - Score: ${ai_score}` }] : []),
      ...(isScheduled ? [{ timestamp: new Date().toISOString(), action: `Call scheduled for ${call_scheduled_at}` }] : [])
    ]
  };
};

// Seed candidates data
export const SEED_CANDIDATES = [
  // Select candidates (shift=Yes, vehicle=Yes, call done)
  createCandidate(1, "Anita Sharma", "9876543210", "Yes", "Yes", "Form", "Done", 9, {exp: "5 years", why: "Passionate about fitness", avail: "Immediate"}),
  createCandidate(5, "Priya Nair", "9001122334", "Yes", "Yes", "Form", "Done", 10, {exp: "7 years", why: "Industry leader", avail: "Immediate"}),
  createCandidate(7, "Kavita Desai", "9876501234", "Yes", "Yes", "Form", "Done", 9, {exp: "6 years", why: "Holistic approach", avail: "Immediate"}),
  createCandidate(9, "Deepa Singh", "9988771122", "Yes", "Yes", "Form", "Done", 8, {exp: "5 years", why: "Brand reputation", avail: "Immediate"}),
  createCandidate(12, "Sanjay Malhotra", "9112234567", "Yes", "Yes", "Form", "Done", 9, {exp: "8 years", why: "Leadership", avail: "Immediate"}),
  createCandidate(15, "Meera Joshi", "9988774455", "Yes", "Yes", "Form", "Done", 10, {exp: "6 years", why: "Perfect fit", avail: "Immediate"}),
  createCandidate(17, "Divya Kapoor", "9001123456", "Yes", "Yes", "Form", "Done", 8, {exp: "5 years", why: "Innovation", avail: "Immediate"}),
  createCandidate(20, "Karthik Bose", "9123451234", "Yes", "Yes", "Form", "Done", 9, {exp: "7 years", why: "Reputation", avail: "Immediate"}),
  createCandidate(23, "Shruti Agarwal", "9001127788", "Yes", "Yes", "Form", "Done", 8, {exp: "5 years", why: "Brand energy", avail: "Immediate"}),
  createCandidate(25, "Riya Saxena", "9876507654", "Yes", "Yes", "Form", "Done", 10, {exp: "6 years", why: "Career move", avail: "Immediate"}),
  createCandidate(28, "Harsh Gupta", "9012349876", "Yes", "Yes", "Form", "Done", 9, {exp: "8 years", why: "Best in industry", avail: "Immediate"}),
  createCandidate(31, "Nidhi Shah", "9876506543", "Yes", "Yes", "Form", "Done", 8, {exp: "5 years", why: "Brand value", avail: "Immediate"}),
  createCandidate(33, "Pallavi Reddy", "9988773344", "Yes", "Yes", "Form", "Done", 9, {exp: "6 years", why: "Culture fit", avail: "Immediate"}),
  createCandidate(36, "Tarun Mehta", "9112238901", "Yes", "Yes", "Form", "Done", 10, {exp: "7 years", why: "Opportunity", avail: "Immediate"}),
  
  // Maybe candidates (mixed Yes/Maybe, call done)
  createCandidate(2, "Rahul Mehra", "9123456780", "Maybe", "Maybe", "Form", "Done", 7, {exp: "2 years", why: "Growth", avail: "2 weeks"}),
  createCandidate(4, "Manish Gupta", "9012345678", "Yes", "Maybe", "Form", "Done", 7, {exp: "4 years", why: "Culture", avail: "Immediate"}),
  createCandidate(13, "Pooja Iyer", "9876509876", "Maybe", "Maybe", "Form", "Done", 6, {exp: "2 years", why: "Workplace", avail: "1 month"}),
  createCandidate(19, "Anjali Verma", "9876508765", "Yes", "Maybe", "Form", "Done", 7, {exp: "4 years", why: "Values", avail: "1 month"}),
  createCandidate(27, "Tanvi Rao", "9988775566", "Yes", "Maybe", "Form", "Done", 6, {exp: "3 years", why: "Alignment", avail: "2 weeks"}),
  createCandidate(35, "Ishita Banerjee", "9001125544", "Yes", "Maybe", "Form", "Done", 7, {exp: "4 years", why: "Passion", avail: "1 month"}),
  
  // Reject candidates (shift=No or vehicle=No, call done)
  createCandidate(37, "Mohit Saxena", "9876501111", "No", "Yes", "Form", "Done", 4, {exp: "3 years", why: "Good opportunity", avail: "Immediate"}),
  createCandidate(38, "Preeti Khanna", "9001122555", "Yes", "No", "Form", "Done", 3, {exp: "2 years", why: "Brand interest", avail: "2 weeks"}),
  createCandidate(39, "Akash Verma", "9123456666", "No", "No", "Form", "Done", 2, {exp: "1 year", why: "Career start", avail: "1 month"}),
  createCandidate(40, "Sunita Rao", "9988777777", "No", "Maybe", "Form", "Done", 4, {exp: "4 years", why: "New challenge", avail: "Immediate"}),
  createCandidate(41, "Kiran Kumar", "9112233888", "Maybe", "No", "Form", "Done", 3, {exp: "2 years", why: "Growth", avail: "2 weeks"}),
  
  // Scheduled candidates (in Schedule & Errors)
  createCandidate(8, "Amit Patel", "9123450987", "Maybe", "Yes", "Form", "Scheduled", null, {exp: "3 years", why: "Innovation", avail: "1 month"}),
  createCandidate(10, "Rajesh Kumar", "9012348765", "No", "Yes", "Form", "Scheduled", null, {exp: "2 years", why: "Advancement", avail: "Immediate"}),
  createCandidate(16, "Vikram Bhatt", "9012347890", "Maybe", "Yes", "Form", "Scheduled", null, {exp: "3 years", why: "Exciting brand", avail: "2 weeks"}),
  createCandidate(21, "Simran Kaur", "9988772233", "Maybe", "Maybe", "Form", "Scheduled", null, {exp: "2 years", why: "Fast growing", avail: "2 weeks"}),
  
  // Retry scheduled candidates
  createCandidate(42, "Lakshmi Nair", "9876512345", "Yes", "Yes", "Form", "1st Retry", null, {exp: "4 years", why: "Career growth", avail: "Immediate"}),
  createCandidate(43, "Sandeep Gupta", "9988765432", "Maybe", "Yes", "Form", "2nd Retry", null, {exp: "3 years", why: "Brand value", avail: "2 weeks"}),
  createCandidate(44, "Priyanka Singh", "9123467890", "Yes", "Maybe", "Form", "3rd Retry", null, {exp: "5 years", why: "Opportunity", avail: "1 month"}),
  createCandidate(45, "Ramesh Kumar", "9001134567", "Maybe", "Maybe", "Form", "Failed", null, {exp: "2 years", why: "Learning", avail: "Immediate"}),
  
  createCandidate(29, "Kritika Malhotra", "9001126677", "Maybe", "Maybe", "Form", "Scheduled", null, {exp: "2 years", why: "Growth potential", avail: "1 month"}),
  createCandidate(32, "Varun Sinha", "9123458765", "Maybe", "Yes", "Form", "Scheduled", null, {exp: "3 years", why: "Industry leader", avail: "2 weeks"}),
  
  // Pending/Error candidates (in Schedule & Errors)
  createCandidate(3, "Sneha Kulkarni", "9988776655", "No", "Yes", "Manual", null, null, null),
  createCandidate(6, "Vikas Rao", "9112233445", "No", "No", "Manual", null, null, null),
  createCandidate(11, "Neha Reddy", "9001129988", "Yes", "Maybe", "Form", "Pending", null, {exp: "3 years", why: "Philosophy", avail: "2 weeks"}),
  createCandidate(14, "Arjun Menon", "9123459876", "Yes", "No", "Form", null, null, {exp: "4 years", why: "Career growth", avail: "Immediate"}),
  createCandidate(18, "Rohit Sharma", "9112235678", "No", "Maybe", "Form", "Pending", null, {exp: "1 year", why: "Learning", avail: "Immediate"}),
  createCandidate(22, "Aditya Nair", "9012346789", "Yes", "No", "Manual", null, null, null),
  createCandidate(24, "Nikhil Chopra", "9112236789", "Maybe", "Yes", "Form", "Pending", null, {exp: "3 years", why: "Development", avail: "1 month"}),
  createCandidate(26, "Gaurav Thakur", "9123457890", "No", "Yes", "Form", null, null, {exp: "2 years", why: "Opportunity", avail: "Immediate"}),
  createCandidate(30, "Suresh Pillai", "9112237890", "Yes", "No", "Form", "Pending", null, {exp: "4 years", why: "Exciting", avail: "Immediate"}),
  createCandidate(34, "Aman Khanna", "9012345432", "No", "Maybe", "Manual", null, null, null),
];

export const getNextId = (candidates) => {
  return Math.max(...candidates.map(c => c.id), 0) + 1;
};
