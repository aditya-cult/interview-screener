# AI Screener - cultfit.in Center Manager Hiring Dashboard

A production-ready, dark-mode HR dashboard for screening and hiring Center Managers at cultfit.in. This demo showcases a complete candidate management workflow with simulated WhatsApp messaging, AI voice screening, and intelligent hiring recommendations.

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation & Running

```bash
# Install dependencies
npm install

# Start development server on http://localhost:8080
npm run dev
```

The application will be available at **http://localhost:8080**

## 📋 Features

### Core Functionality

1. **Candidate Management**
   - Add candidates manually or via CSV upload
   - Track candidate attributes (split shift availability, vehicle ownership)
   - Categorize candidates with tags: Select, Maybe, Reject, Hired
   - Real-time localStorage persistence

2. **WhatsApp Flow (Simulated)**
   - Send WhatsApp messages to candidates
   - Simulate message delivery (90% success rate for demo)
   - Allow candidates to confirm time slots
   - Retry failed messages

3. **AI Voice Screening (Simulated)**
   - Schedule AI calls with candidates
   - Run simulated AI interviews
   - Generate AI hire scores (0-10) based on:
     - Own vehicle: Yes (+2), Maybe (+1), No (0)
     - Split shift: Yes (+2), Maybe (+1), No (0)
     - Base score: 4
   - Play back audio recordings with transcript
   - Get intelligent tag suggestions based on scores:
     - Score ≥8: Recommend "Select"
     - Score 5-7: Recommend "Maybe"
     - Score <5: Recommend "Reject"

4. **Three Main Pages**
   - **Candidates**: Browse and manage candidates by tag (Select/Maybe/Reject tabs)
   - **Schedule & Errors**: Track scheduled calls and resolve messaging errors
   - **Hired**: View hired candidates with export functionality

5. **Data Persistence**
   - All changes persist to localStorage
   - Reset button restores original seed data
   - Audit log tracks last 3 actions per candidate

### UI/UX Features

- Dark mode optimized design
- Smooth micro-interactions and transitions
- Status badges with color coding
- Interactive modals for all actions
- Responsive table layouts
- Real-time count badges on sidebar tabs
- Audio player with seek controls
- CSV import/export functionality

## 📊 Sample Data

The application comes pre-loaded with 6 candidates demonstrating different states:

1. **Anita Sharma** - Maybe tag, WA confirmation pending
2. **Rahul Mehra** - Select tag, Call scheduled
3. **Sneha Kulkarni** - Reject tag, WA failed
4. **Manish Gupta** - Maybe tag, WA confirmation pending
5. **Priya Nair** - Select tag, Call completed with AI score 8
6. **Vikas Rao** - Maybe tag, WA failed

## 🧪 Acceptance Testing Guide

### Test 1: Tag Management
1. Open the application
2. Navigate to **Candidates** page
3. Click on a tag badge (Select/Maybe/Reject pill)
4. Change the tag to a different value
5. ✅ Verify: Candidate moves to the new tag's tab immediately

### Test 2: WhatsApp Flow
1. Find a candidate with tag "Select" or "Maybe"
2. Click **Send WA** button
3. Wait for status to update to "WA Confirmation Pending" (or "Failed" if unlucky)
4. Click on the WA status badge to open modal
5. Select a time slot from the options
6. Click **Confirm Time Slot**
7. ✅ Verify: Status changes to "Confirmed" and call is scheduled

### Test 3: AI Call Simulation
1. Find a candidate with status "Call Scheduled"
2. Click **Run Call** button
3. Wait for AI call to process
4. ✅ Verify: Modal shows:
   - AI score (0-10) with color coding
   - Audio player with playback controls
   - Transcript text
   - AI recommendation with suggested tag
   - Activity log showing recent actions

### Test 4: Accept AI Suggestion
1. In the Call Done modal (from Test 3)
2. Click **Accept** on the AI recommendation
3. ✅ Verify: Candidate tag updates automatically and modal closes

### Test 5: Hire a Candidate
1. Click on any candidate's tag badge
2. Select "Hired" tag
3. Optionally add a note
4. Click **Update Tag**
5. Navigate to **Hired** page
6. ✅ Verify: Candidate appears in hired list with timestamp

### Test 6: Schedule & Errors Page
1. Navigate to **Schedule & Errors** page
2. ✅ Verify: Shows all candidates with:
   - Scheduled calls
   - Failed WhatsApp messages
   - Pending confirmations
3. Click on WA Status or AI Call Status badges
4. ✅ Verify: Modals open with detailed information and action buttons

### Test 7: CSV Upload
1. Go to **Candidates** page
2. Click **Download Sample CSV**
3. Click **Upload CSV**
4. Select the downloaded CSV file
5. Click **Upload**
6. ✅ Verify: Alert shows number of imported candidates
7. ✅ Verify: New candidates appear in the table

### Test 8: Export Hired Candidates
1. Navigate to **Hired** page (ensure at least one candidate is hired)
2. Click **Export CSV** button
3. ✅ Verify: CSV file downloads with hired candidate data

### Test 9: Reset Functionality
1. Make several changes (add candidates, change tags, etc.)
2. Click **Reset** button in top-right
3. Confirm the reset
4. ✅ Verify: All data reverts to original 6 seed candidates
5. ✅ Verify: All modifications are lost

### Test 10: Audit Log
1. Make several actions on a candidate (send WA, schedule call, change tag)
2. Click on the candidate's tag badge to open the change tag modal
3. Scroll to "Recent Activity" section
4. ✅ Verify: Last 3 actions are displayed with timestamps

## 📁 Project Structure

```
ai-screener/
├── public/
│   ├── audio/                    # Sample audio files for demo
│   │   ├── rahul.mp3
│   │   └── priya.mp3
│   └── sample_candidates.csv     # Sample CSV for download
├── src/
│   ├── components/
│   │   ├── badges/
│   │   │   ├── StatusBadge.jsx   # Status display badges
│   │   │   └── TagBadge.jsx      # Tag display badges
│   │   ├── modals/
│   │   │   ├── AddCandidateModal.jsx
│   │   │   ├── CallDoneModal.jsx
│   │   │   ├── ChangeTagModal.jsx
│   │   │   ├── Modal.jsx         # Base modal component
│   │   │   ├── ScheduleCallModal.jsx
│   │   │   ├── UploadCSVModal.jsx
│   │   │   └── WhatsAppModal.jsx
│   │   ├── CandidatesPage.jsx
│   │   ├── CandidateTable.jsx
│   │   ├── HiredPage.jsx
│   │   ├── ScheduleErrorsPage.jsx
│   │   ├── Sidebar.jsx
│   │   └── TopBar.jsx
│   ├── data/
│   │   └── seed.js               # Seed data and utilities
│   ├── hooks/
│   │   └── useStore.js           # Main state management
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js                # Configured for port 8080
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Headless UI** - Accessible modal components
- **Heroicons** - Icon library
- **localStorage** - Data persistence

## 🔧 Configuration

The development server is configured to run on port 8080 in `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 8080,
  },
})
```

## 📝 CSV Format

When uploading candidates via CSV, use this format:

```csv
id,name,phone,split_shift,own_vehicle,source,tag,wa_status,ai_call_status,call_scheduled_at,audio_url,transcript,ai_score
1,John Doe,9876543210,Yes,Yes,CSV,Maybe,--,--,,,,
```

**Required fields:** `name`, `phone`  
**Optional fields:** All others

## 🎯 Key Interactions

### Status Badge Colors
- **Call Done**: Blue
- **Call Scheduled**: Purple
- **WA Confirmed**: Green
- **WA Confirmation Pending**: Yellow
- **WA Fail**: Red
- **--**: Gray

### Tag Colors
- **Select**: Green (recommended hires)
- **Maybe**: Yellow (needs review)
- **Reject**: Red (not suitable)
- **Hired**: Blue (hired successfully)

### AI Score Interpretation
- **8-10**: Strong candidate (Green) → Suggest "Select"
- **5-7**: Moderate candidate (Yellow) → Suggest "Maybe"
- **0-4**: Weak candidate (Red) → Suggest "Reject"

## 🚨 Known Limitations (By Design)

1. **Audio Files**: Placeholder MP3 files are empty - real audio playback simulated
2. **WhatsApp**: 10% failure rate randomly applied for demo purposes
3. **AI Calls**: Transcripts and scores are pre-generated/formula-based
4. **No Backend**: All data stored in browser localStorage
5. **Single User**: No authentication or multi-user support

## 🎬 Demo Scenario

**5-7 Minute Stakeholder Demo Flow:**

1. **Introduction** (30s)
   - Show the dashboard overview
   - Explain the three main pages

2. **Candidate Flow** (2 min)
   - Browse candidates in different tags
   - Add a new candidate manually
   - Send WhatsApp to a candidate
   - Confirm time slot

3. **AI Screening** (2 min)
   - Run an AI call on scheduled candidate
   - Show audio playback and transcript
   - Demonstrate AI score and recommendation
   - Accept the AI suggestion

4. **Hiring Decision** (1 min)
   - Mark a high-scoring candidate as Hired
   - Navigate to Hired page
   - Export hired candidates CSV

5. **Error Handling** (1 min)
   - Show Schedule & Errors page
   - Demonstrate retry functionality
   - Explain error tracking

6. **Reset & Wrap-up** (30s)
   - Use Reset button to restore demo state
   - Show how changes persist across page refreshes

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Or use a different port in vite.config.js
```

### Data Not Persisting
- Check browser localStorage isn't disabled
- Try clearing localStorage and refreshing: `localStorage.clear()`

### Tailwind Styles Not Applying
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 📄 License

This is a demo project for cultfit.in hiring evaluation purposes.

## 👨‍💻 Development Notes

- All state managed through `useStore` hook
- No external API calls - everything is client-side
- Dark mode is the only theme (optimized for demos)
- Smooth animations enhance perceived performance
- Audit logs automatically trim to last 3 entries
- CSV parsing is basic - production apps should use libraries like PapaParse

---

**Built with ❤️ for cultfit.in hiring team**

Ready to demo? Just run `npm run dev` and navigate to http://localhost:8080! 🚀

