// Voice Control
const voiceBtn = document.getElementById('voiceBtn');
let isListening = false;

voiceBtn.addEventListener('click', function() {
    isListening = !isListening;

    if (isListening) {
        voiceBtn.classList.add('listening');
        // In a real app, this would activate the Web Speech API
        console.log("Voice recognition activated. Say: 'Show my Mathematics homework'");

        // Simulate voice command after a delay
        setTimeout(() => {
            filterAssignments('Mathematics');
            voiceBtn.classList.remove('listening');
            isListening = false;
        }, 2000);
    } else {
        voiceBtn.classList.remove('listening');
        console.log("Voice recognition deactivated");
    }
});

// Filter assignments by subject
function filterAssignments(subject) {
    const cards = document.querySelectorAll('.dashboard-card');
    cards.forEach(card => {
        const title = card.querySelector('.card-title').textContent;
        if (title.toLowerCase().includes(subject.toLowerCase())) {
            card.style.display = 'block';
            card.style.animation = 'pulse 1s';
        } else {
            card.style.display = 'none';
        }
    });

    // Reset after 3 seconds
    setTimeout(() => {
        cards.forEach(card => {
            card.style.display = 'block';
            card.style.animation = '';
        });
    }, 3000);
}

// Upload functionality
const dropzone = document.getElementById('dropzone');
const progressContainer = document.getElementById('progressContainer');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');

// Make dropzone interactive
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, highlight, false);
});

['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, unhighlight, false);
});

function highlight() {
    dropzone.classList.add('active');
}

function unhighlight() {
    dropzone.classList.remove('active');
}

dropzone.addEventListener('drop', handleDrop, false);
dropzone.addEventListener('click', () => {
    // In a real app, this would trigger a file input
    simulateUpload();
});

function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
}

function handleFiles(files) {
    simulateUpload();
}

function simulateUpload() {
    progressContainer.style.display = 'block';
    let progress = 0;

    const interval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);

            // Show completion
            progressText.textContent = 'Upload Complete! AI is processing your assignment...';

            // Simulate AI processing
            setTimeout(() => {
                progressText.textContent = 'Assignment processed successfully!';
                progressFill.style.background = 'linear-gradient(90deg, var(--accent), var(--success))';

                // Reset after 3 seconds
                setTimeout(() => {
                    progressContainer.style.display = 'none';
                    progressFill.style.width = '0%';
                    progressFill.style.background = 'linear-gradient(90deg, var(--primary), var(--accent))';
                    progressText.textContent = 'Uploading: 0%';
                }, 3000);
            }, 1500);
        }

        progressFill.style.width = `${progress}%`;
        progressText.textContent = `Uploading: ${Math.round(progress)}%`;
    }, 200);
}

// Upload options
document.getElementById('fileUpload').addEventListener('click', simulateUpload);
document.getElementById('cameraUpload').addEventListener('click', simulateUpload);
document.getElementById('voiceUpload').addEventListener('click', simulateUpload);

// AI Assistant
const aiAssistant = document.getElementById('aiAssistant');
const aiMessages = document.getElementById('aiMessages');
const aiInput = document.getElementById('aiInput');
const aiSend = document.getElementById('aiSend');

aiAssistant.addEventListener('click', function(e) {
    if (!aiAssistant.classList.contains('active')) {
        aiAssistant.classList.add('active');
        e.stopPropagation();
    }
});

// Close AI assistant when clicking outside
document.addEventListener('click', function() {
    if (aiAssistant.classList.contains('active')) {
        aiAssistant.classList.remove('active');
    }
});

// Prevent closing when clicking inside the AI assistant
aiAssistant.querySelector('.ai-chat').addEventListener('click', function(e) {
    e.stopPropagation();
});

// Send message functionality
function sendMessage() {
    const message = aiInput.value.trim();
    if (message) {
        // Add user message
        const userMessage = document.createElement('div');
        userMessage.className = 'message message-user';
        userMessage.textContent = message;
        aiMessages.appendChild(userMessage);

        // Clear input
        aiInput.value = '';

        // Scroll to bottom
        aiMessages.scrollTop = aiMessages.scrollHeight;

        // Simulate AI response after a delay
        setTimeout(() => {
            const aiResponse = document.createElement('div');
            aiResponse.className = 'message message-ai';

            // Simple response logic based on keywords
            if (message.toLowerCase().includes('math') || message.toLowerCase().includes('calculus')) {
                aiResponse.textContent = "I can help with your math assignment! For calculus problems, remember to show each step of your work. Would you like me to explain a specific concept?";
            } else if (message.toLowerCase().includes('due') || message.toLowerCase().includes('deadline')) {
                aiResponse.textContent = "You have 3 assignments due this week. The Physics lab report is due today. Would you like me to help prioritize your tasks?";
            } else if (message.toLowerCase().includes('upload') || message.toLowerCase().includes('submit')) {
                aiResponse.textContent = "You can upload assignments using the drag-and-drop zone or any of the upload options. I'll automatically scan and enhance your submissions.";
            } else {
                aiResponse.textContent = "I understand you're asking about: '" + message + "'. As your AI tutor, I can help explain concepts, check your work, or guide you through difficult problems. How can I assist specifically?";
            }

            aiMessages.appendChild(aiResponse);
            aiMessages.scrollTop = aiMessages.scrollHeight;
        }, 1000);
    }
}

aiSend.addEventListener('click', sendMessage);

aiInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// Add some sample AI messages on startup
setTimeout(() => {
    const welcomeMessage = document.createElement('div');
    welcomeMessage.className = 'message message-ai';
    welcomeMessage.textContent = "I see you have an overdue Calculus assignment. Would you like me to help you with differential equations?";
    aiMessages.appendChild(welcomeMessage);
    aiMessages.scrollTop = aiMessages.scrollHeight;
}, 3000);
