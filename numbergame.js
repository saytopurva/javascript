// Pure JS version for console (Node.js or browser console)
function numbergame(max = 100, maxAttempts = 10) {
  const secret = Math.floor(Math.random() * max) + 1;
  let attempts = 0;
  let guess;

  while (attempts < maxAttempts) {
    guess = parseInt(prompt(`Attempt ${attempts + 1}/${maxAttempts} — Guess a number between 1 and ${max}:`), 10);
    attempts++;

    if (guess === secret) {
      console.log(`🎉 Correct! You got it in ${attempts} ${attempts === 1 ? 'try' : 'tries'}.`);
      return;
    }
    console.log(guess < secret ? 'Too low!' : 'Too high!');
  }

  console.log(`😞 Game over. The number was ${secret}.`);
}

// Run the game
numbergame(100, 10);
