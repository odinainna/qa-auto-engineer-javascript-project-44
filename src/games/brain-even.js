import runGame from '../index.js'
import { getRandomNumber } from '../utils.js'

const description = 'Answer "yes" if the number is even, otherwise answer "no".'

const isEven = number => number % 2 === 0

const getRound = () => {
  const number = getRandomNumber(1, 100)

  return {
    question: String(number),
    correctAnswer: isEven(number) ? 'yes' : 'no',
  }
}

const runEvenGame = () => runGame(description, getRound)

export default runEvenGame
