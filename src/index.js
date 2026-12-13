import readlineSync from 'readline-sync'
import greet from './cli.js'

const roundsCount = 3

const runGame = (description, getRound) => {
  const name = greet()
  console.log(description)

  for (let round = 0; round < roundsCount; round += 1) {
    const { question, correctAnswer } = getRound()

    console.log(`Question: ${question}`)
    const answer = readlineSync.question('Your answer: ')

    if (answer !== correctAnswer) {
      console.log(`'${answer}' is wrong answer ;(. Correct answer was '${correctAnswer}'.`)
      console.log(`Let's try again, ${name}!`)
      return
    }

    console.log('Correct!')
  }

  console.log(`Congratulations, ${name}!`)
}

export default runGame
