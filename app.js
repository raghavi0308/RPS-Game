// cache the dom (storing for future use)
// & reset everything to 0 value
let userScore = 0;
let computerScore = 0;
let moveCount = 0;
const maxMoves = 10;
const userScore_span = document.getElementById('user-score');
const computerScore_span = document.getElementById('computer-score');
const moveCount_span = document.getElementById('move-count');
const scoreBoard_div = document.querySelector('.score-board');
const result_div = document.querySelector('.result');
const rock_div = document.getElementById('rock');
const paper_div = document.getElementById('paper');
const scissors_div = document.getElementById('scissors');
const restartBtn = document.getElementById('restart-btn');

// set up the core function for the computer that will use math.random to loop through an array and return that value
function getComputerChoice() {
const choices = ['rock', 'paper', 'scissors'];
const randomNumber = Math.floor(Math.random() * 3);
return choices[randomNumber];
}

// similar to convertcase but just takes lowercase and replaces with titlecase
function convertCase(anythingIwant) {
if (anythingIwant === 'paper') return 'Paper';
if (anythingIwant === 'scissors') return 'Scissors';
return 'Rock';
}

// Function to update move counter
function updateMoveCounter() {
moveCount++;
moveCount_span.innerHTML = moveCount;
console.log(`Move count updated to: ${moveCount}`);
}

// Function to check if game is over and determine winner
function checkGameEnd() {
console.log(`Checking game end: moveCount = ${moveCount}, maxMoves = ${maxMoves}`);
if (moveCount >= maxMoves) {
    console.log('Game should end now!');
    // Disable all choice buttons
    rock_div.style.pointerEvents = 'none';
    paper_div.style.pointerEvents = 'none';
    scissors_div.style.pointerEvents = 'none';
    
    // Hide the "Make your move" message
    const actionMessage = document.getElementById('action-message');
    actionMessage.style.display = 'none';
    
    // Determine winner
    let winnerMessage = '';
    if (userScore > computerScore) {
        winnerMessage = `&#x1F601; You Win! Final Score: ${userScore} - ${computerScore}`;
    } else if (computerScore > userScore) {
        winnerMessage = `&#x1F61E; Computer Wins! Final Score: ${computerScore} - ${userScore}`;
    } else {
        winnerMessage = `&#x1F633; It's a Tie! Final Score: ${userScore} - ${computerScore}`;
    }
    
    result_div.innerHTML = `<p style="font-size: 28px; color: #4dcc7d;">${winnerMessage}</p>`;
    console.log('About to show restart button');
    restartBtn.style.display = 'block';
    console.log('Restart button display set to block');
}
}

// Function to reset the game
function resetGame() {
userScore = 0;
computerScore = 0;
moveCount = 0;
userScore_span.innerHTML = userScore;
computerScore_span.innerHTML = computerScore;
moveCount_span.innerHTML = moveCount;
result_div.innerHTML = '<p>Paper covers rock. You win!</p>';
restartBtn.style.display = 'none';
    
// Re-enable all choice buttons
rock_div.style.pointerEvents = 'auto';
paper_div.style.pointerEvents = 'auto';
scissors_div.style.pointerEvents = 'auto';

// Show the "Make your move" message again
const actionMessage = document.getElementById('action-message');
actionMessage.style.display = 'block';
}

// Winning Condition - this handles what happens when the user clicks one of the choices where the value is them passed through as a parameter
function win(user, computer) {
userScore++;
// console.log('user score is ' + userScore + ' ' + user);
userScore_span.innerHTML = userScore;
const userName = ' (user)'.fontsize(3).sup();
const compName = ' (comp)'.fontsize(3).sup();
result_div.innerHTML = `<p>${convertCase(user)}${userName} beats ${convertCase(computer)}${compName}. You win!</p>`;
const roundStatus = document.getElementById(user);
roundStatus.classList.add('winningStyles');
setTimeout(() => roundStatus.classList.remove('winningStyles'), 300);
}
// Losing Condition - this handles what happens when the user clicks one of the choices where the value is them passed through as a parameter
function loses(user, computer) {
computerScore++;
// console.log('computer score is ' + computerScore + ' ' + computer);
computerScore_span.innerHTML = computerScore;
const userName = ' (user)'.fontsize(3).sup();
const compName = ' (comp)'.fontsize(3).sup();
result_div.innerHTML = `<p>${convertCase(computer)}${compName} beats ${convertCase(user)}${userName}. You lose!</p>`;
const roundStatus = document.getElementById(user);
roundStatus.classList.add('losingStyles');
setTimeout(() => roundStatus.classList.remove('losingStyles'), 300);
}
// Draw Condition - this handles what happens when the user clicks one of the choices where the value is them passed through as a parameter
function draw(user, computer) {
const userName = ' (user)'.fontsize(3).sup();
const compName = ' (comp)'.fontsize(3).sup();
result_div.innerHTML = `<p>It was a draw! You both chose ${convertCase(user)}</p>`;
// "It was a draw! You both chose " + user + " " + computer; // old js
const roundStatus = document.getElementById(user);
roundStatus.classList.add('drawStyles');
setTimeout(() => roundStatus.classList.remove('drawStyles'), 300);
}

// The core game functions that set up and determine the games actual logic aka paper beats rock etc
function game(userChoice) {
// Check if game is already over
if (moveCount >= maxMoves) {
    return;
}

const computerChoice = getComputerChoice();
// console.log('Game function: user choice is = ' + userChoice);
// console.log('Game function: computer choice is = ' + computerChoice);

// Update move counter
updateMoveCounter();

switch (userChoice + computerChoice) {
case 'paperrock':
case 'rockscissors':
case 'scissorspaper':
win(userChoice, computerChoice);
// console.log("user wins");
break;
case 'rockpaper':
case 'scissorsrock':
case 'paperscissors':
loses(userChoice, computerChoice);
// console.log("computer wins");
break;
case 'rockrock':
case 'scissorsscissors':
case 'paperpaper':
draw(userChoice, computerChoice);
console.log("draw");
break;
}

// Check if game is over after this move
checkGameEnd();
}
// ES5 style of writing this function
// function main() {
// rock_div.addEventListener('click', function() {
// game('rock');
// });
// paper_div.addEventListener('click', function() {
// game('paper');
// });
// scissors_div.addEventListener('click', function() {
// game('scissors');
// });
// }
// ES6 style of writing this function
// This function creates and adds an eventlistener to the rock, paper scissors html element and the passes the value of that element to the game function

function main() {
rock_div.addEventListener('click', () => game('rock'));
paper_div.addEventListener('click', () => game('paper'));
scissors_div.addEventListener('click', () => game('scissors'));
restartBtn.addEventListener('click', resetGame);
}
main();