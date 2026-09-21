#!/usr/bin/env node

  import readlineSync from 'readline-sync';

  console.log('Welcome to the Brain Games!');

  function runGame() {
    const name = readlineSync.question('May I have your name? ');
    console.log(`Hello, ${name}!`);
    const NUMBER_OF_ROUNDS = 3;
  
    console.log('Answer "yes" if the number is even, otherwise answer "no".');

    for (let i = 0; i < NUMBER_OF_ROUNDS; i += 1) {
      const number = Math.floor(Math.random() * 100);
      const answer = readlineSync.question(`Is the number ${number} even? `);

      const correctAnswer = (number % 2 === 0) ? 'yes' : 'no';

      if (answer.toLowerCase() !== correctAnswer) {
        console.log(`'${answer}' is wrong answer ;(. Correct answer was '${correctAnswer}'. Let's try again, ${name}!`);
        return;
      }
      console.log('Correct!');
    }
    console.log(`Congratulations, ${name}!`);
  }

  runGame();
