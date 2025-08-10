// --- Helper function to switch between game sections ---
function switchTo(sectionId){
    // Hide all card sections
    document.querySelectorAll('.card').forEach(card => card.style.display = 'none');
    // Display the specified section
    document.getElementById(sectionId).style.display = 'block';
}

// --- Game 1: Lucky Number Guess Logic ---
function playGuess(){
    const guess = document.getElementById('guess').value;
    const result = document.getElementById('guessResult');
    if (guess === ''){
        result.innerHTML = 'กรุณาใส่ตัวเลขก่อนนะ 😊'; // Prompt user to enter a number
        return;
    }
    // Always "correct" as per the game's nature, as it's a supportive message
    result.innerHTML = `ถูกต้อง! เลขของจ๋าคือ ${guess} — จ๋าถูกเสมอ 🏆💕`;
    // Transition to Game 2 after a short delay
    setTimeout(() => switchTo('game2'), 1500);
}

// --- Game 2: Memory Match Logic ---
const memoryCards = ['🍰', '🍰', '🎁', '🎁', '🎈', '🎈', '💖', '💖']; // Emojis for the memory game cards
let firstCard = null; // Stores the first flipped card
let lockBoard = false; // Prevents additional flips during comparison
let matchesFound = 0; // Counts the number of matched pairs

function startMemory(){
    const gameArea = document.getElementById('memoryGame');
    // Shuffle the cards randomly
    const shuffled = [...memoryCards].sort(() => 0.5 - Math.random());
    gameArea.innerHTML = ''; // Clear previous cards
    firstCard = null;
    lockBoard = false;
    matchesFound = 0;
    document.getElementById('memoryResult').innerHTML = ''; // Clear previous results

    // Create card elements and attach event listeners
    shuffled.forEach((emoji, index) => {
        const cardEl = document.createElement('button');
        cardEl.className = 'game-btn';
        cardEl.textContent = '❓'; // Default hidden state emoji
        cardEl.dataset.emoji = emoji; // Store the actual emoji to reveal
        cardEl.dataset.index = index; // Store index for unique identification (optional for this game)
        cardEl.onclick = () => flipCard(cardEl); // Attach click handler
        gameArea.appendChild(cardEl);
    });
}

function flipCard(cardEl){
    // Prevent flipping if board is locked, same card is clicked, or card is already revealed
    if (lockBoard || cardEl === firstCard || cardEl.textContent !== '❓') return;

    cardEl.textContent = cardEl.dataset.emoji; // Reveal the emoji on the card

    if (!firstCard){
        firstCard = cardEl; // If it's the first card flipped, store it
    } else {
        // If it's the second card flipped, lock the board
        lockBoard = true;
        if (firstCard.dataset.emoji === cardEl.dataset.emoji){
            // Match found
            matchesFound++;
            firstCard.disabled = true; // Disable matched cards
            cardEl.disabled = true;
            firstCard.style.opacity = '0.7'; // Add visual cue for matched cards
            cardEl.style.opacity = '0.7';

            // Reset for the next pair
            firstCard = null;
            lockBoard = false;

            // Check if all pairs have been found
            if (matchesFound === memoryCards.length / 2){
                document.getElementById('memoryResult').innerHTML = 'ยอดเยี่ยม! จับคู่ครบทุกอันแล้ว! 🎉';
                // Transition to Game 3 after a short delay
                setTimeout(() => switchTo('game3'), 1500);
            }
        } else {
            // No match, flip both cards back after a delay
            setTimeout(() => {
                firstCard.textContent = '❓';
                cardEl.textContent = '❓';
                firstCard = null;
                lockBoard = false;
            }, 1000); // Short delay to allow user to see the non-matching cards
        }
    }
}

// --- Game 3: Find the Wishing Star Logic ---
let hasFoundStar = false; // Flag to ensure the star is found only once

function startWishingStarGame(){
    const gameArea = document.getElementById('wishingStarGame');
    const resultDiv = document.getElementById('wishingStarResult');
    gameArea.innerHTML = ''; // Clear previous boxes
    resultDiv.innerHTML = ''; // Clear previous results
    hasFoundStar = false; // Reset flag for new game

    const numBoxes = 5; // Number of gift boxes to display
    // Randomly choose which box will contain the star
    const starIndex = Math.floor(Math.random() * numBoxes);

    // Create gift box buttons
    for (let i = 0; i < numBoxes; i++) {
        const boxBtn = document.createElement('button');
        boxBtn.className = 'game-btn';
        boxBtn.textContent = '🎁'; // Default emoji for an unopened box
        // Store whether this specific box has the star
        boxBtn.dataset.hasStar = (i === starIndex);
        // Attach click handler to reveal contents
        boxBtn.onclick = () => revealWishingStar(boxBtn);
        gameArea.appendChild(boxBtn);
    }
}

function revealWishingStar(clickedBox){
    if (hasFoundStar) return; // If the star has already been found, do nothing

    const resultDiv = document.getElementById('wishingStarResult');
    
    // Disable all boxes temporarily to prevent rapid multiple clicks
    document.querySelectorAll('#wishingStarGame .game-btn').forEach(btn => btn.disabled = true);

    if (clickedBox.dataset.hasStar === 'true'){
        clickedBox.textContent = '⭐'; // Reveal the star emoji
        resultDiv.innerHTML = `เจอแล้ว! นี่คือดาวอธิษฐานของจ๋า! ✨<br>ขอให้คำอธิษฐานของจ๋าเป็นจริงทุกประการนะ! 💖`;
        hasFoundStar = true; // Set flag to true
        // Transition to the final greeting section after a delay
        setTimeout(() => switchTo('greetingSection'), 3000);
    } else {
        clickedBox.textContent = '😔'; // Show a sad face if it's not the star
        resultDiv.innerHTML = 'ยังไม่ใช่กล่องนี้ ลองหากล่องอื่นดูสิ! 😉';
        
        // Re-enable only the boxes that haven't been opened yet after a short delay
        setTimeout(() => {
            document.querySelectorAll('#wishingStarGame .game-btn').forEach(btn => {
                // Only re-enable if the box is still showing the gift emoji
                if (btn.textContent === '🎁') {
                    btn.disabled = false;
                }
            });
            resultDiv.innerHTML = ''; // Clear the hint message after a moment
        }, 1000);
    }
}

// --- Initialize games on load ---
// This ensures that the games are ready to play when the page loads
window.onload = function() {
    startMemory(); // Initialize the memory game
    startWishingStarGame(); // Initialize the wishing star game
};
