/*
  KodNest Premium Build System - Logic & Rendering w/ Digest Engine
*/

console.log('KodNest Premium Design System Initialized');

// State Management
const state = {
    jobs: [], // Loaded from data.js
    saved: JSON.parse(localStorage.getItem('kodnest_saved')) || [],
    preferences: JSON.parse(localStorage.getItem('jobTrackerPreferences')) || {
        roleKeywords: '',
        preferredLocations: '',
        preferredMode: ['Remote', 'Hybrid', 'Onsite'], // Default all
        experienceLevel: 'Fresher',
        skills: '',
        minMatchScore: 40
    },
    filters: {
        search: '',
        location: '',
        mode: '',
        experience: '',
        source: '',
        sort: 'Latest',
        showMatchesOnly: false
    },
    // Test Checklist State
    tests: JSON.parse(localStorage.getItem('jobTrackerTests')) || {
        prefPersist: false,
        scoreCalc: false,
        filterToggle: false,
        savePersist: false,
        applyTab: false,
        statusPersist: false,
        statusFilter: false,
        digestGen: false,
        digestPersist: false,
        noErrors: false
    },
    // Submission State
    submission: JSON.parse(localStorage.getItem('jobTrackerSubmission')) || {
        lovableLink: '',
        githubLink: '',
        deployLink: ''
    }
};

// Initialize
window.addEventListener('load', () => {
    if (typeof REALISTIC_JOBS !== 'undefined') {
        state.jobs = REALISTIC_JOBS;
    }
    router();
    setupMobileMenu();
});

// --- MATCH ENGINE ---
// ... (No changes here)

// --- TEST LOGIC ---

function toggleTest(key) {
    state.tests[key] = !state.tests[key];
    localStorage.setItem('jobTrackerTests', JSON.stringify(state.tests));
    renderCurrentRoute();
}

function resetTests() {
    if (confirm('Reset all test progress?')) {
        Object.keys(state.tests).forEach(k => state.tests[k] = false);
        localStorage.setItem('jobTrackerTests', JSON.stringify(state.tests));
        renderCurrentRoute();
    }
}

function getTestProgress() {
    const total = Object.keys(state.tests).length;
    const passed = Object.values(state.tests).filter(Boolean).length;
    return { total, passed, isComplete: total === passed };
}


// --- MATCH ENGINE (Reduced for brevity in diff, keeping existing) ---
// ...

// To avoid excessive diffs, inserting Test Logic helpers above and Routes below.

// ... (Keeping helpers and renderers)

// --- RENDERERS ---

// ... (Keeping existing renderers)

const renderTestChecklist = () => {
    const { total, passed, isComplete } = getTestProgress();
    const progressColor = isComplete ? 'var(--color-success)' : '#F59E0B';

    const items = [
        { key: 'prefPersist', label: 'Preferences persist after refresh' },
        { key: 'scoreCalc', label: 'Match score calculates correctly' },
        { key: 'filterToggle', label: '"Show only matches" toggle works' },
        { key: 'savePersist', label: 'Save job persists after refresh' },
        { key: 'applyTab', label: 'Apply opens in new tab' },
        { key: 'statusPersist', label: 'Status update persists after refresh' },
        { key: 'statusFilter', label: 'Status filter works correctly' },
        { key: 'digestGen', label: 'Digest generates top 10 by score' },
        { key: 'digestPersist', label: 'Digest persists for the day' },
        { key: 'noErrors', label: 'No console errors on main pages' }
    ];

    return `
        <section class="context-header">
            <h1 class="context-headline">System Verification</h1>
            <p class="context-subtext">Internal QA Checklist.</p>
        </section>
        <div class="workspace-container">
            <main class="primary-workspace">
                <div class="card">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 24px;">
                        <div>
                            <h2 style="font-size: 20px; font-weight: 700;">Pre-Ship Checklist</h2>
                             <div style="color: ${progressColor}; font-weight: 600; margin-top: 4px;">
                                Tests Passed: ${passed} / ${total}
                            </div>
                        </div>
                        <button class="btn btn-secondary" onclick="resetTests()" style="font-size: 12px;">Reset Status</button>
                    </div>

                    ${passed < total ? `
                    <div style="background: #FFFBEB; border: 1px solid #FCD34D; color: #92400E; padding: 12px; border-radius: 8px; margin-bottom: 24px; font-size: 14px;">
                         ⚠️ Resolve all issues before shipping.
                    </div>` : ''}

                    <div class="test-list">
                        ${items.map(item => `
                            <div class="test-item" onclick="toggleTest('${item.key}')">
                                <input type="checkbox" class="test-checkbox" ${state.tests[item.key] ? 'checked' : ''}>
                                <div class="test-label">${item.label}</div>
                            </div>
                        `).join('')}
                    </div>

                    <div style="margin-top: 24px; text-align: right;">
                        <a href="#/jt/08-ship" class="btn btn-primary" ${!isComplete ? 'style="opacity: 0.5; pointer-events: none;"' : ''}>
                            Proceed to Ship &rarr;
                        </a>
                    </div>
                </div>
            </main>
        </div>
    `;
};

const renderShipPage = () => {
    const { isComplete } = getTestProgress();

    if (!isComplete) {
        return `
            <section class="context-header">
                <h1 class="context-headline">Ship Gate</h1>
            </section>
            <div class="workspace-container">
                <main class="primary-workspace">
                    <div class="ship-lock-container">
                        <div style="font-size: 48px; margin-bottom: 16px;">🔒</div>
                        <h2 style="font-size: 24px; margin-bottom: 8px;">Access Denied</h2>
                        <p style="margin-bottom: 24px;">You must complete the verification checklist before shipping.</p>
                        <a href="#/jt/07-test" class="btn btn-secondary">Go to Checklist</a>
                    </div>
                </main>
            </div>
        `;
    }

    return `
        <section class="context-header">
            <h1 class="context-headline">Ready for Takeoff</h1>
        </section>
        <div class="workspace-container">
            <main class="primary-workspace">
                 <div class="ship-unlock-container">
                        <div style="font-size: 48px; margin-bottom: 16px;">🚀</div>
                        <h2 style="font-size: 24px; margin-bottom: 8px;">System Verified</h2>
                        <p style="margin-bottom: 24px;">All tests passed. The build is stable and ready for production.</p>
                        <button class="btn btn-primary" onclick="alert('Build tagged v1.0.0!')">Ship v1.0.0</button>
                </div>
            </main>
        </div>
    `;
};

// Router
window.toggleTest = toggleTest;

// --- SUBMISSION LOGIC ---

function saveSubmissionLink(key, value) {
    state.submission[key] = value;
    localStorage.setItem('jobTrackerSubmission', JSON.stringify(state.submission));
    renderCurrentRoute();
}

function getProjectStatus() {
    const { isComplete } = getTestProgress(); // From Test Logic
    const links = state.submission;
    const hasLinks = links.lovableLink && links.githubLink && links.deployLink;

    // Simple URL validation (basic check)
    const isValidUrl = (s) => s.startsWith('http');
    const linksValid = hasLinks && isValidUrl(links.lovableLink) && isValidUrl(links.githubLink) && isValidUrl(links.deployLink);

    if (isComplete && linksValid) return 'Shipped';
    if (Object.values(state.tests).filter(Boolean).length > 0 || hasLinks) return 'In Progress';
    return 'Not Started';
}

function copyFinalSubmission() {
    const links = state.submission;
    const text = `------------------------------------------
Job Notification Tracker — Final Submission

Lovable Project:
${links.lovableLink}

GitHub Repository:
${links.githubLink}

Live Deployment:
${links.deployLink}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced
------------------------------------------`;

    navigator.clipboard.writeText(text).then(() => alert("Final Submission copied to clipboard!"));
}

const renderSubmissionProof = () => {
    const status = getProjectStatus();
    const { total, passed } = getTestProgress();

    const steps = [
        { label: 'Project Setup & Design System', status: 'Completed' },
        { label: 'Global Layout & Navigation', status: 'Completed' },
        { label: 'Job Feed & Data Layer', status: 'Completed' },
        { label: 'Match Intelligence Engine', status: 'Completed' },
        { label: 'Daily Digest Engine', status: 'Completed' },
        { label: 'Job Status Tracking', status: 'Completed' },
        { label: 'Documentation & Demo', status: 'Completed' },
        { label: 'Internal QA & Verification', status: passed === total ? 'Completed' : 'Pending' }
    ];

    const getStatusBadge = (s) => {
        if (s === 'Shipped') return '<span class="badge" style="background:var(--color-success); color:white;">Shipped</span>';
        if (s === 'In Progress') return '<span class="badge" style="background:#FEF3C7; color:#B45309;">In Progress</span>';
        return '<span class="badge" style="background:#F3F4F6; color:#374151;">Not Started</span>';
    };

    return `
        <section class="context-header">
            <h1 class="context-headline">Final Submission</h1>
            <p class="context-subtext">Project 1 — Job Notification Tracker</p>
        </section>
        <div class="workspace-container">
            <main class="primary-workspace">
                
                <!-- Status Banner -->
                <div class="card" style="margin-bottom: 24px; display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <h2 style="font-size: 18px; font-weight: 700; margin-bottom: 4px;">Project Status</h2>
                        <p style="font-size: 14px; color: var(--color-text-secondary);">
                            ${status === 'Shipped' ? 'Project 1 Shipped Successfully.' : 'Complete all requirements to ship.'}
                        </p>
                    </div>
                    ${getStatusBadge(status)}
                </div>

                <!-- Step Summary -->
                <div class="card" style="margin-bottom: 24px;">
                    <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 16px;">Step Completion Summary</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px;">
                        ${steps.map((step, i) => `
                            <div style="display: flex; justify-content: space-between; padding: 12px; background: #F9FAFB; border-radius: 8px; font-size: 14px;">
                                <span style="font-weight: 500;">${i + 1}. ${step.label}</span>
                                <span style="color: ${step.status === 'Completed' ? 'var(--color-success)' : '#9CA3AF'}; font-weight: 600;">
                                    ${step.status}
                                </span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Artifact Collection -->
                <div class="card">
                     <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 16px;">Artifact Collection</h3>
                     
                     <div class="form-group">
                        <label class="form-label">Lovable Project Link *</label>
                        <input type="text" class="input-field" 
                               value="${state.submission.lovableLink}" 
                               placeholder="https://lovable.dev/..."
                               oninput="saveSubmissionLink('lovableLink', this.value)">
                     </div>
                     <div class="form-group">
                        <label class="form-label">GitHub Repository Link *</label>
                        <input type="text" class="input-field" 
                               value="${state.submission.githubLink}" 
                               placeholder="https://github.com/..."
                               oninput="saveSubmissionLink('githubLink', this.value)">
                     </div>
                     <div class="form-group">
                        <label class="form-label">Deployed URL *</label>
                        <input type="text" class="input-field" 
                               value="${state.submission.deployLink}" 
                               placeholder="https://vercel.app/..."
                               oninput="saveSubmissionLink('deployLink', this.value)">
                     </div>

                     <div style="margin-top: 24px; border-top: 1px solid #E5E7EB; padding-top: 24px;">
                        <button class="btn btn-primary" onclick="copyFinalSubmission()" 
                                style="width: 100%; justify-content: center; padding: 12px;"
                                ${status !== 'Shipped' ? 'disabled style="width: 100%; opacity: 0.5; cursor: not-allowed;"' : ''}>
                            ${status === 'Shipped' ? '📋 Copy Final Submission' : '🚫 Complete Requirements to Export'}
                        </button>
                        ${status !== 'Shipped' ? `
                             <p style="text-align: center; font-size: 12px; color: #DC2626; margin-top: 12px;">
                                Requires 10/10 Tests Passed & All Links Provided.
                             </p>
                        ` : ''}
                     </div>
                </div>

            </main>
        </div>
    `;
};


// Router logic moved to end of file to ensure all renderers are defined.


// --- MATCH ENGINE ---

function calculateMatchScore(job) {
    if (!state.preferences.roleKeywords) return 0; // No score if no prefs

    let score = 0;
    const prefs = state.preferences;

    // Normalize basic inputs
    const roleKeywords = prefs.roleKeywords.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    const userSkills = prefs.skills.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);
    const prefLocs = prefs.preferredLocations.toLowerCase().split(',').map(s => s.trim()).filter(Boolean);

    // 1. Role Keyword in Title (+25)
    if (roleKeywords.some(kw => job.title.toLowerCase().includes(kw))) {
        score += 25;
    }

    // 2. Role Keyword in Description (+15)
    if (roleKeywords.some(kw => job.description.toLowerCase().includes(kw))) {
        score += 15;
    }

    // 3. Location Match (+15)
    if (prefLocs.some(loc => job.location.toLowerCase().includes(loc))) {
        score += 15;
    }

    // 4. Mode Match (+10)
    if (prefs.preferredMode.includes(job.mode)) {
        score += 10;
    }

    // 5. Experience Match (+10)
    if (job.experience === prefs.experienceLevel) {
        score += 10;
    }

    // 6. Skill Overlap (+15)
    const jobSkills = job.skills.map(s => s.toLowerCase());
    if (userSkills.some(skill => jobSkills.some(js => js.includes(skill)))) {
        score += 15;
    }

    // 7. Posted Recently (+5)
    if (job.postedDaysAgo <= 2) {
        score += 5;
    }

    // 8. Source LinkedIn (+5)
    if (job.source === 'LinkedIn') {
        score += 5;
    }

    return Math.min(score, 100); // Cap at 100
}

function getScoreBadgeClass(score) {
    if (score >= 80) return 'badge-score-high';
    if (score >= 60) return 'badge-score-med';
    if (score >= 40) return 'badge-score-low';
    return 'badge-score-low'; // Default/Grey
}

// --- DIGEST LOGIC ---

function getDigestKey() {
    const today = new Date().toISOString().split('T')[0];
    return `jobTrackerDigest_${today}`;
}

function generateDigest() {
    // 1. Calculate scores
    const scoredJobs = state.jobs.map(job => ({
        ...job,
        matchScore: calculateMatchScore(job)
    }));

    // 2. Sort: Match Score (Desc) -> Posted (Asc)
    const topJobs = scoredJobs
        .filter(j => j.matchScore > 0) // Only relevance
        .sort((a, b) => {
            if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
            return a.postedDaysAgo - b.postedDaysAgo;
        })
        .slice(0, 10); // Top 10

    // 3. Save
    const digestData = {
        date: new Date().toISOString(),
        jobIds: topJobs.map(j => j.id)
    };
    localStorage.setItem(getDigestKey(), JSON.stringify(digestData));

    // 4. Render
    renderCurrentRoute();
}

function loadDigest() {
    const key = getDigestKey();
    const data = localStorage.getItem(key);
    if (!data) return null;

    const parsed = JSON.parse(data);
    const jobs = parsed.jobIds.map(id => getJobById(id)).filter(Boolean);
    // Add active scores (in case prefs changed slightly, but we keep the digest fixed unless regenerated manually? 
    // Actually, user requirement implies fixed. But we need scores for display. We'll re-calc score based on current prefs for display purposes, 
    // OR we could have stored scores. Re-calc is safer for "current" relevance, but digest list is fixed ID-wise.
    return jobs.map(j => ({ ...j, matchScore: calculateMatchScore(j) }));
}

function copyDigestToClipboard() {
    const jobs = loadDigest();
    if (!jobs) return;

    let text = `My 9AM Job Digest - ${new Date().toLocaleDateString()}\n\n`;
    jobs.forEach((job, index) => {
        text += `${index + 1}. ${job.title} at ${job.company}\n`;
        text += `   Match: ${job.matchScore}% | ${job.location}\n`;
        text += `   Apply: ${job.applyUrl}\n\n`;
    });

    navigator.clipboard.writeText(text).then(() => alert("Digest copied to clipboard!"));
}

function emailDigestDraft() {
    const jobs = loadDigest();
    if (!jobs) return;

    let body = `Here are my top job matches for today:\n\n`;
    jobs.forEach((job, index) => {
        body += `${index + 1}. ${job.title} at ${job.company} (${job.matchScore}% Match)\n`;
        body += `${job.applyUrl}\n\n`;
    });

    const subject = encodeURIComponent(`My 9AM Job Digest - ${new Date().toLocaleDateString()}`);
    const bodyEncoded = encodeURIComponent(body);
    window.open(`mailto:?subject=${subject}&body=${bodyEncoded}`);
}


// --- HELPER FUNCTIONS ---

function saveJob(id) {
    if (state.saved.includes(id)) {
        state.saved = state.saved.filter(jobId => jobId !== id);
    } else {
        state.saved.push(id);
    }
    localStorage.setItem('kodnest_saved', JSON.stringify(state.saved));
    renderCurrentRoute();
}

function savePreferences() {
    const form = document.getElementById('pref-form');
    // Helper to get checked boxes
    const getChecked = (name) => Array.from(form.querySelectorAll(`input[name="${name}"]:checked`)).map(cb => cb.value);

    state.preferences = {
        roleKeywords: form.querySelector('#roleKeywords').value,
        preferredLocations: form.querySelector('#preferredLocations').value,
        preferredMode: getChecked('preferredMode'),
        experienceLevel: form.querySelector('#experienceLevel').value,
        skills: form.querySelector('#skills').value,
        minMatchScore: parseInt(form.querySelector('#minMatchScore').value)
    };

    localStorage.setItem('jobTrackerPreferences', JSON.stringify(state.preferences));
    alert('Preferences saved! You can now generate a personalized digest.');
}

function getJobById(id) {
    return state.jobs.find(j => j.id === id);
}

function openModal(id) {
    const job = getJobById(id);
    if (!job) return;

    // Recalculate score for display
    const score = calculateMatchScore(job);
    const scoreClass = getScoreBadgeClass(score);

    const modal = document.getElementById('modal-container');
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeModal()">&times;</button>
            <div style="display:flex; justify-content:space-between; align-items:start;">
                <h2 style="font-family: var(--font-heading); font-size: 24px;">${job.title}</h2>
                ${state.preferences.roleKeywords ? `<span class="badge ${scoreClass}">Match: ${score}%</span>` : ''}
            </div>
            <p style="color: var(--color-text-secondary); margin-bottom: 16px;">${job.company} • ${job.location}</p>
            
            <div style="margin-bottom: 24px;">
                <h4 style="font-size: 14px; margin-bottom: 8px;">Description</h4>
                <p style="font-size: 14px; line-height: 1.6;">${job.description}</p>
            </div>

            <div style="margin-bottom: 24px;">
                <h4 style="font-size: 14px; margin-bottom: 8px;">Skills</h4>
                <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                    ${job.skills.map(skill => `<span class="badge badge-neutral">${skill}</span>`).join('')}
                </div>
            </div>

             <div style="display: flex; gap: 16px;">
                <a href="${job.applyUrl}" target="_blank" class="btn btn-primary">Apply Now</a>
                <button class="btn btn-secondary" onclick="saveJob(${job.id})">
                    ${state.saved.includes(job.id) ? 'Unsave' : 'Save Job'}
                </button>
            </div>
        </div>
    `;
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal-container').style.display = 'none';
}

function filterJobs() {
    return state.jobs.map(job => {
        return { ...job, matchScore: calculateMatchScore(job) };
    }).filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(state.filters.search.toLowerCase()) ||
            job.company.toLowerCase().includes(state.filters.search.toLowerCase());
        const matchesLoc = state.filters.location === '' || job.location.includes(state.filters.location);
        const matchesMode = state.filters.mode === '' || job.mode === state.filters.mode;
        const matchesExp = state.filters.experience === '' || job.experience === state.filters.experience;
        const matchesThreshold = !state.filters.showMatchesOnly || (job.matchScore >= state.preferences.minMatchScore);
        return matchesSearch && matchesLoc && matchesMode && matchesExp && matchesThreshold;
    }).sort((a, b) => {
        if (state.filters.sort === 'Latest') return a.postedDaysAgo - b.postedDaysAgo;
        if (state.filters.sort === 'Match Score') return b.matchScore - a.matchScore;
        if (state.filters.sort === 'Salary') {
            const getVal = (s) => parseInt(s.replace(/\D/g, '')) || 0;
            return getVal(b.salaryRange) - getVal(a.salaryRange);
        }
        return 0;
    });
}

function renderJobCard(job) {
    const isSaved = state.saved.includes(job.id);
    const hasPrefs = state.preferences.roleKeywords.length > 0;
    const scoreBadge = hasPrefs ?
        `<span class="badge ${getScoreBadgeClass(job.matchScore)}" style="margin-left:auto;">${job.matchScore}% Match</span>`
        : '';

    return `
        <div class="job-card" onclick="openModal(${job.id})">
            <div class="job-header">
                <div>
                    <div class="job-title">${job.title}</div>
                    <div class="job-company">${job.company}</div>
                </div>
                ${scoreBadge}
            </div>
            <div class="job-details">
                <span class="detail-item">📍 ${job.location}</span>
                <span class="detail-item">💼 ${job.experience}</span>
                <span class="detail-item">💰 ${job.salaryRange}</span>
                <span class="detail-item">🕒 ${job.postedDaysAgo}d ago</span>
                <div class="job-source-badge" style="margin-left: auto; align-self: center;">${job.source}</div>
            </div>
            <div class="job-actions" onclick="event.stopPropagation()">
                <div style="font-size: 12px; color: ${job.mode === 'Remote' ? 'var(--color-success)' : '#666'}; font-weight: 500;">
                    ${job.mode}
                </div>
                <div style="display: flex; gap: 8px;">
                     <button class="btn btn-secondary" style="padding: 6px 12px; font-size: 12px;" onclick="saveJob(${job.id})">
                        ${isSaved ? 'Saved' : 'Save'}
                    </button>
                    <a href="${job.applyUrl}" target="_blank" class="btn btn-primary" style="padding: 6px 12px; font-size: 12px;">Apply</a>
                </div>
            </div>
        </div>
    `;
}

// --- RENDERERS ---

const renderDashboard = () => {
    const filteredJobs = filterJobs();
    const experiences = ["Fresher", "0-1 Years", "1-3 Years", "3-5 Years"];
    const hasPrefs = state.preferences.roleKeywords.length > 0;

    return `
        <section class="context-header">
            <h1 class="context-headline">Dashboard</h1>
            <p class="context-subtext">Found ${filteredJobs.length} matches based on your criteria.</p>
        </section>
        <div class="workspace-container">
            <main class="primary-workspace">
                ${!hasPrefs ? `
                <div class="pref-banner">
                    <span><strong>Start Matching:</strong> Set your preferences to enable intelligent scoring.</span>
                    <a href="#/settings" class="btn btn-primary" style="padding: 6px 12px; font-size: 12px;">Set Preferences</a>
                </div>` : ''}

                <div class="filter-bar">
                    <input type="text" class="search-input" placeholder="Search roles or companies..." 
                           value="${state.filters.search}" oninput="updateFilter('search', this.value)">
                    <select class="filter-select" onchange="updateFilter('mode', this.value)">
                        <option value="">All Modes</option>
                        <option value="Remote" ${state.filters.mode === 'Remote' ? 'selected' : ''}>Remote</option>
                        <option value="Hybrid" ${state.filters.mode === 'Hybrid' ? 'selected' : ''}>Hybrid</option>
                        <option value="Onsite" ${state.filters.mode === 'Onsite' ? 'selected' : ''}>Onsite</option>
                    </select>
                    <select class="filter-select" onchange="updateFilter('experience', this.value)">
                        <option value="">Experience</option>
                        ${experiences.map(e => `<option value="${e}" ${state.filters.experience === e ? 'selected' : ''}>${e}</option>`).join('')}
                    </select>
                     <select class="filter-select" onchange="updateFilter('sort', this.value)">
                        <option value="Latest" ${state.filters.sort === 'Latest' ? 'selected' : ''}>Latest</option>
                        <option value="Match Score" ${state.filters.sort === 'Match Score' ? 'selected' : ''}>Match Score</option>
                        <option value="Salary" ${state.filters.sort === 'Salary' ? 'selected' : ''}>Salary</option>
                    </select>
                    ${hasPrefs ? `
                    <div style="width: 100%; display: flex; align-items: center; margin-top: 12px; padding-top: 12px; border-top: 1px solid #eee;">
                        <label class="toggle-switch">
                            <input type="checkbox" class="toggle-input" 
                                   ${state.filters.showMatchesOnly ? 'checked' : ''} 
                                   onchange="updateFilter('showMatchesOnly', this.checked)">
                            <span>Show only matches > ${state.preferences.minMatchScore}%</span>
                        </label>
                    </div>` : ''}
                </div>

                <div class="job-feed" style="display: flex; flex-direction: column; gap: 16px;">
                    ${filteredJobs.length > 0
            ? filteredJobs.map(job => renderJobCard(job)).join('')
            : '<div class="empty-state"><p>No matches found.</p></div>'}
                </div>
            </main>
             <aside class="secondary-panel">
                <div class="card">
                    <h3>Stats</h3>
                    <div style="display: flex; justify-content: space-between; margin-top: 16px;">
                        <div style="text-align: center;">
                            <div style="font-size: 24px; font-weight: 700; font-family: var(--font-heading);">${state.jobs.length}</div>
                            <div style="font-size: 12px; color: var(--color-text-secondary);">Jobs</div>
                        </div>
                        <div style="text-align: center;">
                            <div style="font-size: 24px; font-weight: 700; font-family: var(--font-heading); color: var(--color-accent);">${state.saved.length}</div>
                            <div style="font-size: 12px; color: var(--color-text-secondary);">Saved</div>
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    `;
};

const renderSaved = () => {
    const savedJobs = state.jobs.filter(job => state.saved.includes(job.id));
    const withScore = savedJobs.map(j => ({ ...j, matchScore: calculateMatchScore(j) }));
    return `
       <section class="context-header">
           <h1 class="context-headline">Saved Jobs</h1>
           <p class="context-subtext">You have saved ${savedJobs.length} opportunities.</p>
       </section>
       <div class="workspace-container">
           <main class="primary-workspace">
                <div class="job-feed" style="display: flex; flex-direction: column; gap: 16px;">
                   ${withScore.length > 0
            ? withScore.map(job => renderJobCard(job)).join('')
            : '<div class="empty-state"><h3>No saved jobs</h3></div>'}
               </div>
           </main>
       </div>
    `;
};

const renderDigest = () => {
    const digestJobs = loadDigest();
    const hasPrefs = state.preferences.roleKeywords.length > 0;
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

    // Empty State: No Prefs
    if (!hasPrefs) {
        return `
            <section class="context-header">
                <h1 class="context-headline">Daily Digest</h1>
                <p class="context-subtext">Automated morning playlist.</p>
            </section>
             <div class="workspace-container">
                <main class="primary-workspace">
                    <div class="empty-state">
                        <h3>Personalize Your Digest</h3>
                        <p>Set your preferences to unlock your daily top 10 matches.</p>
                        <a href="#/settings" class="btn btn-primary" style="margin-top: 16px;">Set Preferences</a>
                    </div>
                </main>
            </div>
        `;
    }

    // State: Generate Button (Simulated Trigger)
    if (!digestJobs) {
        return `
            <section class="context-header">
                <h1 class="context-headline">Daily Digest</h1>
                <p class="context-subtext">${today}</p>
            </section>
            <div class="workspace-container">
                <main class="primary-workspace">
                    <div class="card" style="text-align: center; padding: 40px;">
                        <h2 style="font-family: var(--font-heading); margin-bottom: 16px;">Ready for your morning brief?</h2>
                        <p style="margin-bottom: 24px; color: var(--color-text-secondary);">
                            We have analyzed ${state.jobs.length} jobs against your profile.
                        </p>
                        <button class="btn btn-primary" onclick="generateDigest()">Generate Today's 9AM Digest (Simulated)</button>
                        <p style="font-size: 12px; color: #999; margin-top: 16px;">Demo Mode: Daily trigger simulated manually.</p>
                    </div>
                </main>
            </div>
        `;
    }

    // State: Display Digest (Email Style)
    return `
        <div class="digest-container">
            <div class="digest-actions">
                 <button class="btn-outline" onclick="copyDigestToClipboard()">📋 Copy to Clipboard</button>
                 <button class="btn-outline" onclick="emailDigestDraft()">📧 Create Email Draft</button>
            </div>
            
            <div class="email-paper">
                <div class="digest-header">
                    <div class="digest-title">Top 10 Jobs For You</div>
                    <div class="digest-date">${today} • 9AM Digest</div>
                </div>
                <div class="digest-body">
                    ${digestJobs.length > 0 ? digestJobs.map(job => `
                        <div class="digest-item">
                            <div class="digest-job-main">
                                <a href="javascript:void(0)" onclick="openModal(${job.id})" class="digest-job-title">
                                    ${job.title}
                                </a>
                                <div class="digest-job-meta">
                                    ${job.company} • ${job.location} • ${job.experience}
                                    <span class="digest-job-score">${job.matchScore}% Match</span>
                                </div>
                            </div>
                            <a href="${job.applyUrl}" target="_blank" class="btn btn-secondary" style="font-size: 12px; padding: 6px 12px;">Apply</a>
                        </div>
                    `).join('') : '<p style="text-align:center; padding: 20px;">No matching roles today. Check again tomorrow.</p>'}
                </div>
                <div class="digest-footer">
                    This digest was generated based on your preferences.<br>
                    KodNest Premium Notification System
                </div>
            </div>

            ${state.highlightedStatus.length > 0 ? `
            <div class="card" style="margin-top: 24px; max-width: 680px; margin-left: auto; margin-right: auto;">
                <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 12px;">Recent Status Updates</h3>
                <div class="history-list">
                    ${state.highlightedStatus.map(h => `
                        <div class="history-item">
                            <span><strong>${h.title}</strong> at ${h.company}</span>
                            <span>
                                <span class="badge status-${h.status.toLowerCase().replace(' ', '-')}" style="font-size: 10px;">${h.status}</span>
                                <span style="color: #999; margin-left: 8px;">${h.date}</span>
                            </span>
                        </div>
                    `).join('')}
                </div>
            </div>` : ''}
        </div>
    `;
};


const renderSettings = () => {
    const p = state.preferences;
    // Helper to check
    const isCk = (val) => p.preferredMode.includes(val) ? 'checked' : '';

    return `
        <section class="context-header">
            <h1 class="context-headline">Preferences</h1>
            <p class="context-subtext">Customize your job matching criteria.</p>
        </section>
        <div class="workspace-container">
            <main class="primary-workspace">
                <div class="card" id="pref-form">
                    <div class="form-group">
                        <label class="form-label">Role Keywords (Comma separated)</label>
                        <input type="text" id="roleKeywords" class="input-field" value="${p.roleKeywords}" placeholder="e.g. Frontend, React, Java">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Preferred Locations (Comma separated)</label>
                        <input type="text" id="preferredLocations" class="input-field" value="${p.preferredLocations}" placeholder="e.g. Remote, Bangalore">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Skills (Comma separated)</label>
                        <input type="text" id="skills" class="input-field" value="${p.skills}" placeholder="e.g. JavaScript, AWS, Python">
                    </div>
                    
                    <div style="display: flex; gap: 24px; margin-bottom: 16px;">
                        <div style="flex: 1;" class="form-group">
                            <label class="form-label">Experience Level</label>
                            <select id="experienceLevel" class="form-select">
                                <option value="Fresher" ${p.experienceLevel === 'Fresher' ? 'selected' : ''}>Fresher</option>
                                <option value="0-1 Years" ${p.experienceLevel === '0-1 Years' ? 'selected' : ''}>0-1 Years</option>
                                <option value="1-3 Years" ${p.experienceLevel === '1-3 Years' ? 'selected' : ''}>1-3 Years</option>
                                <option value="3-5 Years" ${p.experienceLevel === '3-5 Years' ? 'selected' : ''}>3-5 Years</option>
                            </select>
                        </div>
                         <div style="flex: 1;" class="form-group">
                             <label class="form-label">Work Mode</label>
                             <div style="display: flex; gap: 12px; margin-top: 10px;">
                                <label><input type="checkbox" name="preferredMode" value="Remote" ${isCk('Remote')}> Remote</label>
                                <label><input type="checkbox" name="preferredMode" value="Hybrid" ${isCk('Hybrid')}> Hybrid</label>
                                <label><input type="checkbox" name="preferredMode" value="Onsite" ${isCk('Onsite')}> Onsite</label>
                             </div>
                        </div>
                    </div>

                    <div class="form-group">
                        <label class="form-label">Minimum Match Score: <span id="scoreVal">${p.minMatchScore}</span>%</label>
                        <input type="range" id="minMatchScore" class="range-slider" min="0" max="100" value="${p.minMatchScore}" oninput="document.getElementById('scoreVal').innerText = this.value">
                        <p style="font-size: 12px; color: #888; margin-top: 8px;">Jobs below this score will be hidden when "Show Matches Only" is enabled.</p>
                    </div>

                    <div style="margin-top: 24px;">
                         <button class="btn btn-primary" onclick="savePreferences()">Save Preferences</button>
                    </div>
                </div>
            </main>
        </div>
    `;
};

function updateFilter(key, value) {
    state.filters[key] = value;
    renderCurrentRoute();
}

// Router
const routes = {
    '/': {
        render: () => `
            <section class="hero-section">
                <h1 class="hero-headline">Stop Missing The Right Jobs.</h1>
                <p class="hero-subtext">Precision-matched job discovery delivered daily at 9AM.</p>
                <a href="#/settings" class="btn btn-primary" style="font-size: 18px; padding: 16px 32px;">Start Tracking</a>
            </section>`
    },
    '/dashboard': { render: renderDashboard },
    '/saved': { render: renderSaved },
    '/settings': { render: renderSettings },
    '/digest': { render: renderDigest },
    '/proof': {
        render: () => `
            <section class="context-header">
                <h1 class="context-headline">System Documentation</h1>
                <p class="context-subtext">How the Intelligence Engine works.</p>
            </section>
             <div class="workspace-container">
                <main class="primary-workspace">
                    <div class="card" style="margin-bottom: 24px;">
                        <h2 style="font-family: var(--font-heading); margin-bottom: 16px;">Match Score Algorithm</h2>
                        <p style="margin-bottom: 16px; color: var(--color-text-secondary);">
                            The <strong>KodNest Intelligence Engine</strong> scores every job from 0-100 based on your preferences.
                            Here is the breakdown of the scoring weights:
                        </p>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
                            <div style="background: #F9FAFB; padding: 16px; border-radius: 8px; border: 1px solid #E5E7EB;">
                                <div style="font-size: 24px; font-weight: 700; color: var(--color-accent);">+25</div>
                                <div style="font-size: 14px; color: #666;">Role Keyword Match</div>
                            </div>
                            <div style="background: #F9FAFB; padding: 16px; border-radius: 8px; border: 1px solid #E5E7EB;">
                                <div style="font-size: 24px; font-weight: 700; color: var(--color-accent);">+15</div>
                                <div style="font-size: 14px; color: #666;">Location Match</div>
                            </div>
                            <div style="background: #F9FAFB; padding: 16px; border-radius: 8px; border: 1px solid #E5E7EB;">
                                <div style="font-size: 24px; font-weight: 700; color: var(--color-accent);">+15</div>
                                <div style="font-size: 14px; color: #666;">Skill Overlap</div>
                            </div>
                            <div style="background: #F9FAFB; padding: 16px; border-radius: 8px; border: 1px solid #E5E7EB;">
                                <div style="font-size: 24px; font-weight: 700; color: var(--color-accent);">+10</div>
                                <div style="font-size: 14px; color: #666;">Work Mode Match</div>
                            </div>
                             <div style="background: #F9FAFB; padding: 16px; border-radius: 8px; border: 1px solid #E5E7EB;">
                                <div style="font-size: 24px; font-weight: 700; color: var(--color-accent);">+10</div>
                                <div style="font-size: 14px; color: #666;">Experience Match</div>
                            </div>
                        </div>
                    </div>

                    <div class="card">
                        <h2 style="font-family: var(--font-heading); margin-bottom: 16px;">Daily Digest Logic</h2>
                        <ul style="list-style-type: disc; padding-left: 20px; color: var(--color-text-secondary); line-height: 1.6;">
                            <li style="margin-bottom: 8px;">Generated daily at 9:00 AM local time.</li>
                            <li style="margin-bottom: 8px;">Selects the <strong>Top 10</strong> jobs sorted by Match Score (Primary) and Recency (Secondary).</li>
                            <li style="margin-bottom: 8px;">Persisted locally for 24 hours so you don't lose track of your morning list.</li>
                        </ul>
                    </div>
                </main>
            </div>
        `
    },
    '/jt/07-test': { render: renderTestChecklist },
    '/jt/08-ship': { render: renderShipPage },
    '/jt/proof': { render: renderSubmissionProof }
};

function renderCurrentRoute() {
    let hash = window.location.hash.slice(1) || '/';
    if (hash === '') hash = '/';
    const route = routes[hash] || routes['/'];
    if (route) document.getElementById('app-content').innerHTML = route.render();

    // Setup nav active states (ignoring test routes in main nav)
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${hash}`) link.classList.add('active');
    });
}

function router() { renderCurrentRoute(); document.querySelector('.main-nav').classList.remove('open'); }
function setupMobileMenu() {
    const btn = document.querySelector('.mobile-menu-btn');
    if (btn) btn.addEventListener('click', () => document.querySelector('.main-nav').classList.toggle('open'));
}

window.addEventListener('hashchange', router);

// Exports
window.updateFilter = updateFilter;
window.saveJob = saveJob;
window.savePreferences = savePreferences;
window.openModal = openModal;
window.closeModal = closeModal;
window.generateDigest = generateDigest;
window.copyDigestToClipboard = copyDigestToClipboard;
window.emailDigestDraft = emailDigestDraft;
window.resetTests = resetTests;
window.toggleTest = toggleTest;
