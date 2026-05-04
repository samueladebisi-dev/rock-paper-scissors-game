const choices = ['rock', 'paper', 'scissors'];
const choicesImgs = {
  rock: 'images/rock.png',
  paper: 'images/paper.png',
  scissors: 'images/scissors.png'
};

const computerChoiceImg = document.getElementById('computer-choice');
const player = document.querySelector('#player');
const resultText = document.getElementById('result-text');

function getResult(player, computer) {
  if (player === computer) return "It's a draw!";
  
  if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'scissors' && computer === 'paper') ||
    (player === 'paper' && computer === 'rock')
  ) {
    return 'You win!';
  }
  
  return 'Computer wins!';
}

player.addEventListener('click', (event) => {
  if (event.target.classList.contains('choice')) {
    const playerChoice = event.target.id;
    const randomChoice = choices[Math.floor(Math.random() * 3)];

    // Show computer section
    document.getElementById('computer').style.display = 'block';

    // Set computer image
    computerChoiceImg.src = choicesImgs[randomChoice];

    // Get result
    const result = getResult(playerChoice, randomChoice);

    // Display result
    resultText.textContent = result;
  }
});