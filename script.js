// Typewriter Effect
const messages = [
    "Happiest birthday🎂!",
    "Miss You BHAVA 🫂❤️‍🔥",
    "Bappa Bless You",
 
];
let messageIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeWriter() {
    const currentMessage = messages[messageIndex];
    const typedText = document.getElementById('typed-text');

    if (isDeleting) {
        typedText.textContent = currentMessage.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typedText.textContent = currentMessage.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentMessage.length) {
        isDeleting = true;
        typingSpeed = 1500;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        messageIndex = (messageIndex + 1) % messages.length;
        typingSpeed = 500;
    }

    setTimeout(typeWriter, typingSpeed);
}

setTimeout(typeWriter, 1000);

// Music Control
const birthdaySong = document.getElementById('birthdaySong');
const musicToggle = document.getElementById('music-toggle');
let musicPlaying = false;

document.body.addEventListener('click', function initAudio() {
    if (!musicPlaying) {
        birthdaySong.muted = false;
        birthdaySong.play()
            .then(() => {
                musicPlaying = true;
                musicToggle.textContent = "🔊 Music On";
            })
            .catch(e => console.log("Audio play failed:", e));
    }
    document.body.removeEventListener('click', initAudio);
}, { once: true });

musicToggle.addEventListener('click', () => {
    if (musicPlaying) {
        birthdaySong.pause();
        musicToggle.textContent = "🔇 Music Off";
    } else {
        birthdaySong.play();
        musicToggle.textContent = "🔊 Music On";
    }
    musicPlaying = !musicPlaying;
});

// Celebrate Button Action
document.getElementById('celebrate-btn').addEventListener('click', function () {
    // 1. Confetti explosion
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
    });

    // 2. Change button appearance
    this.textContent = "Yay! 🎉";
    this.style.background = "linear-gradient(45deg, #4ecdc4, #556270)";

    // 3. Replace all images with selected 4 images
    const imageFilenames = ["10.jpg", "11.jpg", "12.jpg", "13.jpg"];
    const memoriesGrid = document.querySelector('.memories-grid');
    memoriesGrid.innerHTML = ''; // Clear previous images

    imageFilenames.forEach((filename, index) => {
        const img = document.createElement('img');
        img.src = filename;
        img.classList.add('memory');
        img.alt = `Memory ${index + 1}`;

        // Zoom effect on click
        img.addEventListener('click', function () {
            this.classList.toggle('memory-zoom');
        });

        memoriesGrid.appendChild(img);
    });

    // 4. Ensure music is playing
    if (!musicPlaying) {
        birthdaySong.play();
        musicPlaying = true;
        musicToggle.textContent = "🔊 Music On";
    }
});
