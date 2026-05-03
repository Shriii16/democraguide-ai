// --- DATA DEFINITIONS ---

// Updated Timeline Data for specific stages of the Indian Election System
const electionData = [
    {
        title: "Welcome to DemocraGuide India",
        description: "Democracy works best when everyone participates. The Election Commission of India (ECI) manages the world's largest democratic exercise. Let's explore how elections work in India step-by-step!",
        cards: []
    },
    {
        title: "1. Voter Registration",
        description: "Before you can vote, you need to be on the electoral roll. The ECI issues an Electors Photo Identity Card (EPIC) to eligible voters.",
        cards: [
            { title: "Eligibility", content: "You must be an Indian citizen, 18 years or older on the qualifying date, and a resident of the polling area." },
            { title: "Form 6", content: "To register as a new voter, you need to fill out Form 6, which can be done via the Voter Helpline App or the ECI website." },
            { title: "Voter ID (EPIC)", content: "Once registered, you receive an EPIC card. However, your name MUST be on the voter list to vote on election day." }
        ]
    },
    {
        title: "2. Announcement & MCC",
        description: "The Election Commission announces the dates for the elections. The moment dates are announced, the Model Code of Conduct (MCC) comes into effect.",
        cards: [
            { title: "Election Schedule", content: "The ECI announces polling dates, which can happen in multiple phases depending on the state or national level." },
            { title: "Model Code of Conduct (MCC)", content: "Strict guidelines for political parties and candidates to ensure free and fair elections. For example, the ruling party cannot announce new schemes." },
            { title: "Notifications", content: "The formal legal notification of the election is issued by the President or Governor." }
        ]
    },
    {
        title: "3. Candidate Nomination",
        description: "Candidates who want to contest the elections file their nomination papers with the Returning Officer.",
        cards: [
            { title: "Filing Nominations", content: "Candidates submit details about their assets, criminal records, and educational qualifications." },
            { title: "Scrutiny", content: "The Returning Officer checks the nomination papers to ensure they are valid." },
            { title: "Withdrawal", content: "Candidates have a specific window of time to withdraw their names if they change their minds before the final list is published." }
        ]
    },
    {
        title: "4. Campaigning",
        description: "Political parties and candidates try to convince voters why they are the best choice for the job.",
        cards: [
            { title: "Manifestos", content: "Parties release documents detailing the promises and policies they will implement if elected." },
            { title: "Rallies & Roadshows", content: "Leaders travel across constituencies to address the public directly." },
            { title: "Silent Period", content: "Campaigning must stop completely 48 hours before the end of polling to allow voters to think peacefully." }
        ]
    },
    {
        title: "5. Voting Day",
        description: "It's time to make your voice heard! In India, most voting is done electronically.",
        cards: [
            { title: "Polling Booth", content: "You go to your designated polling booth. Officials verify your identity against the voter list." },
            { title: "EVMs", content: "Electronic Voting Machines (EVMs) are used. You press the blue button next to your chosen candidate's symbol." },
            { title: "VVPAT", content: "A Voter Verifiable Paper Audit Trail (VVPAT) machine prints a slip showing your vote for 7 seconds so you can verify it." }
        ]
    },
    {
        title: "6. Counting & Results",
        description: "Once voting in all phases ends, election officials carefully count the votes on a pre-decided date.",
        cards: [
            { title: "Strong Rooms", content: "EVMs are kept highly secure in 'Strong Rooms' under CCTV surveillance and armed guard until counting day." },
            { title: "Counting Process", content: "Counting happens in the presence of candidates or their representatives to ensure transparency." },
            { title: "Declaration", content: "The Returning Officer officially declares the winner who secures the highest number of valid votes (First Past the Post system)." }
        ]
    }
];

// Flashcard Data for Indian Elections
const flashcardData = [
    {
        q: "What is the minimum age to be eligible to vote in India?",
        a: "18 years old on the qualifying date (usually January 1st of the year)."
    },
    {
        q: "What form do you need to fill out to register as a new voter?",
        a: "Form 6. It can be filled online via the ECI portal or offline."
    },
    {
        q: "What does EVM stand for?",
        a: "Electronic Voting Machine. It is the device used to cast votes in India."
    },
    {
        q: "What is VVPAT?",
        a: "Voter Verifiable Paper Audit Trail. It allows voters to verify that their vote was cast correctly via a printed paper slip visible for 7 seconds."
    },
    {
        q: "What is the Model Code of Conduct (MCC)?",
        a: "A set of guidelines issued by the ECI to regulate the conduct of political parties and candidates to ensure free and fair elections."
    },
    {
        q: "How many hours before polling must campaigning stop?",
        a: "48 hours before the end of polling. This is known as the 'Silent Period'."
    }
];

// Quiz Data for Indian Elections
const quizData = [
    {
        question: "Which document is essential to prove your voter registration at the polling booth?",
        options: ["Passport", "Aadhaar Card", "EPIC (Voter ID Card)", "Driving License"],
        correctIndex: 2
    },
    {
        question: "What is the primary function of a VVPAT machine?",
        options: ["To register new voters", "To print a slip showing who you voted for", "To count the votes", "To transmit votes online"],
        correctIndex: 1
    },
    {
        question: "Who issues the Model Code of Conduct (MCC)?",
        options: ["The Prime Minister", "The Supreme Court", "The Election Commission of India", "The President"],
        correctIndex: 2
    },
    {
        question: "What form is used for the inclusion of a new name in the electoral roll?",
        options: ["Form 6", "Form 7", "Form 8", "Form 9"],
        correctIndex: 0
    },
    {
        question: "How long must the 'Silent Period' last before polling ends?",
        options: ["24 hours", "36 hours", "48 hours", "72 hours"],
        correctIndex: 2
    }
];

// --- TIMELINE WIZARD LOGIC ---
let currentStep = 0;
const progressBar = document.getElementById('progress-bar');
const stepsIndicator = document.getElementById('steps-indicator');
const wizardContent = document.getElementById('wizard-content');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

function initWizard() {
    stepsIndicator.innerHTML = '';
    electionData.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'step-dot';
        dot.textContent = index === 0 ? 'Start' : index;
        stepsIndicator.appendChild(dot);
    });
    renderStep();
    updateControls();
}

function renderStep() {
    const data = electionData[currentStep];
    const progress = (currentStep / (electionData.length - 1)) * 100;
    progressBar.style.width = `${progress}%`;

    const dots = document.querySelectorAll('.step-dot');
    dots.forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index < currentStep) {
            dot.classList.add('completed');
            dot.innerHTML = '✓';
        } else if (index === currentStep) {
            dot.classList.add('active');
            dot.innerHTML = index === 0 ? 'Start' : index;
        } else {
             dot.innerHTML = index === 0 ? 'Start' : index;
        }
    });

    let cardsHtml = '';
    if (data.cards && data.cards.length > 0) {
        cardsHtml = '<div class="info-card-grid">';
        data.cards.forEach(card => {
            cardsHtml += `
                <div class="info-card">
                    <h3>${card.title}</h3>
                    <p style="color: var(--text-secondary); font-size: 0.95rem;">${card.content}</p>
                </div>
            `;
        });
        cardsHtml += '</div>';
    }

    wizardContent.innerHTML = `
        <div class="step-content active">
            <h2 class="step-title">${data.title}</h2>
            <p class="step-description">${data.description}</p>
            ${cardsHtml}
        </div>
    `;
}

function updateControls() {
    btnPrev.disabled = currentStep === 0;
    
    if (currentStep === electionData.length - 1) {
        btnNext.textContent = 'Finish';
    } else if (currentStep === 0) {
        btnNext.textContent = 'Start Guide';
    } else {
        btnNext.textContent = 'Next Step';
    }
}

btnNext.addEventListener('click', () => {
    if (currentStep < electionData.length - 1) {
        currentStep++;
        renderStep();
        updateControls();
    } else {
        wizardContent.innerHTML = `
            <div class="step-content active" style="text-align: center;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🎉</div>
                <h2 class="step-title">You understand the process!</h2>
                <p class="step-description">You have completed the Indian DemocraGuide. Why not test your knowledge by switching to the <b>Flashcards</b> tab?</p>
                <button class="btn btn-secondary" onclick="currentStep=0; renderStep(); updateControls();" style="margin-top: 1rem;">Restart Guide</button>
            </div>
        `;
        btnNext.style.display = 'none';
        btnPrev.style.display = 'none';
    }
});

btnPrev.addEventListener('click', () => {
    if (currentStep > 0) {
        currentStep--;
        renderStep();
        updateControls();
        btnNext.style.display = 'block';
        btnPrev.style.display = 'block';
    }
});


// --- FLASHCARD LOGIC ---
let currentFlashcardIdx = 0;
const flashcardEl = document.getElementById('current-flashcard');
const fcQuestionEl = document.getElementById('fc-question');
const fcAnswerEl = document.getElementById('fc-answer');
const fcCounterEl = document.getElementById('fc-counter');
const fcBtnPrev = document.getElementById('fc-btn-prev');
const fcBtnNext = document.getElementById('fc-btn-next');

function renderFlashcard() {
    // Reset flip state silently
    flashcardEl.style.transition = 'none';
    flashcardEl.classList.remove('is-flipped');
    
    setTimeout(() => {
        flashcardEl.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        const card = flashcardData[currentFlashcardIdx];
        fcQuestionEl.textContent = card.q;
        fcAnswerEl.textContent = card.a;
        fcCounterEl.textContent = `${currentFlashcardIdx + 1} / ${flashcardData.length}`;
        
        fcBtnPrev.disabled = currentFlashcardIdx === 0;
        fcBtnNext.disabled = currentFlashcardIdx === flashcardData.length - 1;
    }, 50);
}

flashcardEl.addEventListener('click', () => {
    flashcardEl.classList.toggle('is-flipped');
});

fcBtnNext.addEventListener('click', () => {
    if (currentFlashcardIdx < flashcardData.length - 1) {
        currentFlashcardIdx++;
        renderFlashcard();
    }
});

fcBtnPrev.addEventListener('click', () => {
    if (currentFlashcardIdx > 0) {
        currentFlashcardIdx--;
        renderFlashcard();
    }
});


// --- QUIZ LOGIC ---
let currentQuizIdx = 0;
let quizScore = 0;
let hasAnswered = false;

const quizQuestionEl = document.getElementById('quiz-question');
const quizOptionsEl = document.getElementById('quiz-options');
const quizProgressEl = document.getElementById('quiz-progress');
const quizBtnNext = document.getElementById('quiz-btn-next');
const quizContent = document.getElementById('quiz-content');
const quizResults = document.getElementById('quiz-results');
const finalScoreEl = document.getElementById('final-score');
const totalScoreEl = document.getElementById('total-score');
const quizBtnRestart = document.getElementById('quiz-btn-restart');

function renderQuizQuestion() {
    hasAnswered = false;
    quizBtnNext.disabled = true;
    
    const qData = quizData[currentQuizIdx];
    quizProgressEl.textContent = `Question ${currentQuizIdx + 1} of ${quizData.length}`;
    quizQuestionEl.textContent = qData.question;
    
    quizOptionsEl.innerHTML = '';
    qData.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option';
        btn.textContent = option;
        btn.onclick = () => selectQuizOption(index, btn);
        quizOptionsEl.appendChild(btn);
    });
}

function selectQuizOption(selectedIndex, btnElement) {
    if (hasAnswered) return;
    hasAnswered = true;
    quizBtnNext.disabled = false;
    
    const correctIndex = quizData[currentQuizIdx].correctIndex;
    const allOptions = quizOptionsEl.querySelectorAll('.quiz-option');
    
    if (selectedIndex === correctIndex) {
        btnElement.classList.add('correct');
        quizScore++;
    } else {
        btnElement.classList.add('incorrect');
        // Highlight correct answer
        allOptions[correctIndex].classList.add('correct');
    }
    
    // Disable all options
    allOptions.forEach(btn => btn.style.pointerEvents = 'none');
}

quizBtnNext.addEventListener('click', () => {
    if (currentQuizIdx < quizData.length - 1) {
        currentQuizIdx++;
        renderQuizQuestion();
    } else {
        // Show Results
        quizContent.style.display = 'none';
        quizResults.style.display = 'block';
        finalScoreEl.textContent = quizScore;
        totalScoreEl.textContent = quizData.length;
    }
});

quizBtnRestart.addEventListener('click', () => {
    currentQuizIdx = 0;
    quizScore = 0;
    quizContent.style.display = 'block';
    quizResults.style.display = 'none';
    renderQuizQuestion();
});


// --- TAB TOGGLE LOGIC ---
const btnTimelineMode = document.getElementById('btn-timeline-mode');
const btnFlashcardMode = document.getElementById('btn-flashcard-mode');
const btnQuizMode = document.getElementById('btn-quiz-mode');

const sectionTimeline = document.getElementById('timeline-section');
const sectionFlashcards = document.getElementById('flashcards-section');
const sectionQuiz = document.getElementById('quiz-section');

function hideAllSections() {
    sectionTimeline.style.display = 'none';
    sectionFlashcards.style.display = 'none';
    sectionQuiz.style.display = 'none';
    btnTimelineMode.classList.remove('active');
    btnFlashcardMode.classList.remove('active');
    btnQuizMode.classList.remove('active');
}

btnTimelineMode.addEventListener('click', () => {
    hideAllSections();
    btnTimelineMode.classList.add('active');
    sectionTimeline.style.display = 'block';
});

btnFlashcardMode.addEventListener('click', () => {
    hideAllSections();
    btnFlashcardMode.classList.add('active');
    sectionFlashcards.style.display = 'block';
    if(fcQuestionEl.textContent === 'Question') {
        renderFlashcard();
    }
});

btnQuizMode.addEventListener('click', () => {
    hideAllSections();
    btnQuizMode.classList.add('active');
    sectionQuiz.style.display = 'block';
    if(quizQuestionEl.textContent === 'Question goes here') {
        renderQuizQuestion();
    }
});


// --- AI CHAT LOGIC (Simulated for Demo) ---
const aiToggleBtn = document.getElementById('ai-chat-toggle');
const aiPanel = document.getElementById('ai-chat-panel');
const aiCloseBtn = document.getElementById('ai-close-btn');
const aiSendBtn = document.getElementById('ai-send-btn');
const aiInput = document.getElementById('ai-input');
const aiMessagesContainer = document.getElementById('ai-messages');

function toggleChat() {
    if (aiPanel.style.display === 'none' || aiPanel.style.display === '') {
        aiPanel.style.display = 'flex';
        aiToggleBtn.style.display = 'none';
        aiInput.focus();
    } else {
        aiPanel.style.display = 'none';
        aiToggleBtn.style.display = 'flex';
    }
}

aiToggleBtn.addEventListener('click', toggleChat);
aiCloseBtn.addEventListener('click', toggleChat);

// Basic simulated responses for the demo focusing on Indian Elections
function getSimulatedAiResponse(input) {
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes('evm')) {
        return "EVM stands for Electronic Voting Machine. They have been widely used in Indian elections since the late 1990s. They replaced paper ballots to make counting faster and reduce invalid votes. You press the blue button next to your candidate's symbol to vote!";
    } else if (lowerInput.includes('register') || lowerInput.includes('form 6')) {
        return "To register to vote in India, you need to fill out Form 6. You can do this online on the National Voters' Services Portal (NVSP) or the Voter Helpline App. You need to be 18 years old and a citizen of India.";
    } else if (lowerInput.includes('mcc') || lowerInput.includes('code of conduct')) {
        return "The Model Code of Conduct (MCC) is a set of guidelines issued by the Election Commission of India. It kicks in as soon as election dates are announced. It ensures a level playing field by preventing the ruling party from using government resources for campaigning.";
    } else if (lowerInput.includes('vvpat')) {
        return "VVPAT is the Voter Verifiable Paper Audit Trail. When you vote on an EVM, a paper slip is printed behind a glass window on the VVPAT machine. It shows the symbol you voted for, stays visible for 7 seconds, and then falls into a sealed box. It helps ensure your vote was recorded correctly.";
    } else if (lowerInput.includes('who can vote') || lowerInput.includes('age')) {
        return "In India, any citizen who is 18 years of age or older on the qualifying date (usually January 1st) is eligible to vote, provided they are registered and have their name on the electoral roll.";
    } else {
        return "That's a great question about the Indian election process! While I'm just a demo AI right now, the actual Election Commission of India (ECI) website is the best place for official details. Can I help you with EVMs, voter registration, or the Model Code of Conduct?";
    }
}

async function sendAiMessage() {
    const text = aiInput.value.trim();
    if (!text) return;

    // Add user message to UI
    appendMessage('user', text);
    aiInput.value = '';

    // Show typing indicator
    const typingId = 'typing-' + Date.now();
    const typingHtml = `<div id="${typingId}" class="typing-indicator">AI is thinking...</div>`;
    aiMessagesContainer.insertAdjacentHTML('beforeend', typingHtml);
    scrollToBottom();

    // Simulate network delay for realism
    setTimeout(() => {
        // Remove typing indicator
        const typingEl = document.getElementById(typingId);
        if(typingEl) typingEl.remove();
        
        // Get and append simulated response
        const reply = getSimulatedAiResponse(text);
        appendMessage('ai', reply);
    }, 1500);
}

function appendMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    msgDiv.textContent = text;
    aiMessagesContainer.appendChild(msgDiv);
    scrollToBottom();
}

function scrollToBottom() {
    aiMessagesContainer.scrollTop = aiMessagesContainer.scrollHeight;
}

aiSendBtn.addEventListener('click', sendAiMessage);
aiInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendAiMessage();
});


// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    initWizard();
    renderFlashcard();
    renderQuizQuestion();
});
