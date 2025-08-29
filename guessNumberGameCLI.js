const readline = require('readline');

function guessNumberGameCLI(max = 100, maxAttempts = 10) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const secret = Math.floor(Math.random() * max) + 1;
  let attempts = 0;

  const ask = () => {
    if (attempts >= maxAttempts) {
      console.log(`❌ Game over. The number was ${secret}.`);
      rl.close();
      return;
    }

    rl.question(`Attempt ${attempts + 1}/${maxAttempts} — Your guess: `, answer => {
      attempts++;
      const guess = parseInt(answer, 10);

      if (guess === secret) {
        console.log(`✅ You nailed it in ${attempts} ${attempts === 1 ? 'try' : 'tries'}!`);
        rl.close();
      } else {
        console.log(guess < secret ? 'Higher...' : 'Lower...');
        ask();
      }
    });
  };

  ask();
}

guessNumberGameCLI(50, 5);
