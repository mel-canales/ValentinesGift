// Mobile-First Valentine's Interactive Script

let noClickCount = 0;
let yesClickCount = 0;
let totalAttempts = 0;
let attemptHistory = []; // Track the sequence of attempts

const noMessages = [
    "NO? Try again men! 😤",
    "Why you pick no MEN?! U DONT LOVE ME?! 😭💔",
    "Why you so mean accept my love PLEASE!!!! 🥺💕"
];

const yesMessages = [
    "YES?!! REALLY?!! 😱💖",
    "You sure about me men?! 🤔💕",
    "OMG no backing out on me MEN!! 🔥💝"
];

const noImages = [
    "noreponds/NO 1.jpg",
    "noreponds/NO 2.jpg",
    "noreponds/NO 3.jpg"
];

const yesImages = [
    "yesreponds/YES 1.jpg",
    "yesreponds/YES 2.jpg",
    "yesreponds/YES 3.jpg"
];

const originalImage = "question/pic.jpg";

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Start with loading screen
    setTimeout(() => {
        nextScreen('welcome');
    }, 2000);
    
    // Add touch event listeners for better mobile experience
    addTouchSupport();
});

// Screen navigation
function nextScreen(screenId) {
    const currentScreen = document.querySelector('.screen.active');
    const nextScreen = document.getElementById(screenId);
    
    if (currentScreen) {
        currentScreen.classList.remove('active');
    }
    
    setTimeout(() => {
        nextScreen.classList.add('active');
        
        // Add entrance animations based on screen
        if (screenId === 'welcome') {
            animateWelcome();
        } else if (screenId === 'question') {
            animateQuestion();
            resetQuestion();
        } else if (screenId === 'yes-celebration') {
            animateCelebration();
        }
    }, 300);
}

// Reset question screen to original state
function resetQuestion() {
    noClickCount = 0;
    yesClickCount = 0;
    totalAttempts = 0;
    attemptHistory = [];
    const questionImage = document.getElementById('questionImage');
    const questionMessage = document.getElementById('questionMessage');
    const noButton = document.getElementById('noButton');
    const yesButton = document.querySelector('.btn-yes');
    const imageContainer = questionImage.parentElement;
    
    // Reset image to original
    questionImage.src = originalImage;
    
    // Remove banana hamster overlay
    imageContainer.classList.remove('banana-hamster-overlay');
    
    // Clear message
    questionMessage.textContent = '';
    
    // Reset no button position and style
    noButton.style.position = 'relative';
    noButton.style.left = '';
    noButton.style.top = '';
    noButton.style.transform = '';
    noButton.style.opacity = '1';
    noButton.style.fontSize = '';
    noButton.style.padding = '';
    noButton.style.minWidth = '';
    noButton.style.minHeight = '';
    noButton.textContent = 'No';
    
    // Reset yes button
    yesButton.style.transform = '';
    yesButton.style.animation = '';
    yesButton.innerHTML = 'YES! 💖';
}

// Handle Yes button click - need 4 clicks to proceed
function handleYes() {
    const questionImage = document.getElementById('questionImage');
    const questionMessage = document.getElementById('questionMessage');
    const yesButton = event.target;
    const imageContainer = questionImage.parentElement;
    
    yesClickCount++;
    
    // Remove any existing overlays
    imageContainer.classList.remove('banana-hamster-overlay');
    
    // Show yes response based on how many yes clicks so far
    if (yesClickCount === 1) {
        questionMessage.textContent = yesMessages[0];
        questionMessage.style.animation = 'celebrationBounce 0.8s ease-out';
        if (yesImages[0]) questionImage.src = yesImages[0];
        yesButton.style.transform = 'scale(1.1)';
        yesButton.innerHTML = 'YES! I MEAN IT! 💖';
    } else if (yesClickCount === 2) {
        questionMessage.textContent = yesMessages[1];
        questionMessage.style.animation = 'celebrationBounce 0.8s ease-out';
        if (yesImages[1]) questionImage.src = yesImages[1];
        yesButton.style.transform = 'scale(1.2)';
        yesButton.innerHTML = 'ABSOLUTELY YES! 💕';
        yesButton.style.animation = 'bigGlow 1s ease-in-out infinite alternate';
    } else if (yesClickCount === 3) {
        questionMessage.textContent = yesMessages[2];
        questionMessage.style.animation = 'celebrationBounce 0.8s ease-out';
        if (yesImages[2]) questionImage.src = yesImages[2];
        yesButton.style.transform = 'scale(1.3)';
        yesButton.innerHTML = 'YES FOREVER! 🎉💖';
        yesButton.style.animation = 'bigGlow 0.5s ease-in-out infinite alternate';
    } else if (yesClickCount >= 4) {
        // After 4 yes clicks - go to celebration!
        yesButton.style.transform = 'scale(1.5)';
        yesButton.innerHTML = 'YES! 🎉🎊💖';
        
        // Extra celebration haptic
        if (navigator.vibrate) {
            navigator.vibrate([200, 100, 200, 100, 200]);
        }
        
        nextScreen('yes-celebration');
        return;
    }
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
}

// Handle No button click - need 4 clicks to reset
function handleNo() {
    const questionImage = document.getElementById('questionImage');
    const questionMessage = document.getElementById('questionMessage');
    const noButton = document.getElementById('noButton');
    const imageContainer = questionImage.parentElement;
    
    noClickCount++;
    
    // Show no response based on how many no clicks so far
    if (noClickCount === 1) {
        questionMessage.textContent = noMessages[0];
        questionMessage.style.animation = 'shake 0.5s ease-in-out';
        if (noImages[0]) questionImage.src = noImages[0];
        moveNoButton(noButton);
        noButton.style.transform = 'scale(0.9) rotate(5deg)';
    } else if (noClickCount === 2) {
        questionMessage.textContent = noMessages[1];
        questionMessage.style.animation = 'shake 0.5s ease-in-out';
        if (noImages[1]) questionImage.src = noImages[1];
        moveNoButton(noButton);
        noButton.style.transform = 'scale(0.8) rotate(-10deg)';
        noButton.style.opacity = '0.8';
    } else if (noClickCount === 3) {
        questionMessage.textContent = noMessages[2];
        questionMessage.style.animation = 'shake 0.5s ease-in-out';
        if (noImages[2]) questionImage.src = noImages[2];
        moveNoButton(noButton);
        noButton.style.transform = 'scale(0.7) rotate(15deg)';
        noButton.style.opacity = '0.6';
        noButton.textContent = 'No...?';
    } else if (noClickCount >= 4) {
        // After 4 no clicks - reset everything
        imageContainer.classList.remove('banana-hamster-overlay');
        resetQuestion();
        questionMessage.textContent = "Fine! Let's try this again... 😏";
        questionMessage.style.animation = 'bounce 1s ease-in-out';
        return;
    }
    
    // Haptic feedback
    if (navigator.vibrate) {
        navigator.vibrate(200);
    }
}

// Move No button to random position within the container
function moveNoButton(button) {
    const container = button.closest('.button-container');
    
    if (!button || !container) return;
    
    // Make button absolutely positioned
    button.style.position = 'absolute';
    
    // Get container dimensions
    const containerRect = container.getBoundingClientRect();
    const buttonRect = button.getBoundingClientRect();
    
    // Calculate random position within container (with some padding)
    const padding = 20;
    const maxX = Math.max(0, containerRect.width - buttonRect.width - padding);
    const maxY = Math.max(0, containerRect.height - buttonRect.height - padding);
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    // Apply random position
    button.style.left = randomX + 'px';
    button.style.top = randomY + 'px';
    
    // Add some rotation for fun
    const randomRotation = (Math.random() - 0.5) * 45;
    const currentTransform = button.style.transform || '';
    button.style.transform = currentTransform + ` rotate(${randomRotation}deg)`;
}

// Restart the experience
function restart() {
    const allScreens = document.querySelectorAll('.screen');
    allScreens.forEach(screen => screen.classList.remove('active'));
    
    // Reset question screen
    resetQuestion();
    
    // Start over with loading
    document.getElementById('loading').classList.add('active');
    setTimeout(() => {
        nextScreen('welcome');
    }, 1500);
}

// Animation functions
function animateWelcome() {
    const title = document.querySelector('.personal-title');
    const image = document.querySelector('.personal-image-container');
    const message = document.querySelector('.personal-message');
    const button = document.querySelector('#welcome .btn-primary');
    
    // Stagger animations
    setTimeout(() => {
        if (title) title.style.animation = 'fadeInUp 0.8s ease-out';
    }, 200);
    
    setTimeout(() => {
        if (image) image.style.animation = 'scaleIn 0.8s ease-out';
    }, 600);
    
    setTimeout(() => {
        if (message) message.style.animation = 'fadeInUp 0.8s ease-out';
    }, 1000);
    
    setTimeout(() => {
        if (button) {
            button.style.opacity = '0';
            button.style.transform = 'translateY(20px)';
            button.style.transition = 'all 0.5s ease-out';
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        }
    }, 1400);
}

function animateQuestion() {
    const title = document.querySelector('.question-title');
    const yesButton = document.querySelector('.btn-yes');
    
    // Make the question pulse
    if (title) {
        title.style.animation = 'pulse 2s ease-in-out infinite';
    }
    
    // Make yes button glow
    if (yesButton) {
        yesButton.style.animation = 'glow 2s ease-in-out infinite alternate';
    }
}

function animateCelebration() {
    // Start flower animations
    const celebrationScreen = document.getElementById('yes-celebration');
    celebrationScreen.classList.remove('not-loaded');
    
    // Start flower animations
    setTimeout(() => {
        const flowerElements = celebrationScreen.querySelectorAll('.flower, .grow-ans, .growing-grass');
        flowerElements.forEach(element => {
            element.style.animationPlayState = 'running';
        });
    }, 500);
    
    // Start confetti animation
    const confetti = document.querySelectorAll('.confetti');
    confetti.forEach((piece, index) => {
        piece.style.animationDelay = (index * 0.2) + 's';
    });
    
    // Animate celebration images
    const images = document.querySelectorAll('.celebration-image-container');
    images.forEach((img, index) => {
        img.style.animationDelay = (1.5 + index * 0.2) + 's';
    });
}

// Touch support enhancements
function addTouchSupport() {
    // Prevent zoom on double tap for buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('touchend', function(e) {
            e.preventDefault();
            // Small delay to prevent double-tap zoom
            setTimeout(() => {
                this.click();
            }, 10);
        });
    });
    
    // Add touch feedback to buttons
    buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.transform = (this.style.transform || '') + ' scale(0.95)';
        });
        
        button.addEventListener('touchend', function() {
            // Reset transform but keep any existing transforms
            const currentTransform = this.style.transform.replace('scale(0.95)', '').trim();
            this.style.transform = currentTransform;
        });
    });
}

// Easter egg: Konami code for extra surprise
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.keyCode);
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s linear infinite';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
});

// Add rainbow animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);