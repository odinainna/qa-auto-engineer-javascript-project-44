import runGame from '../index.js'
import { getRandomNumber } from '../utils.js'

const description = 'Find the greatest common divisor of given numbers.'

const getGcd = (a, b) => (b === 0 ? a : getGcd(b, a % b))

const getRound = () => {
  const num1 = getRandomNumber(1, 100)
  const num2 = getRandomNumber(1, 100)

  return {
    question: `${num1} ${num2}`,
    correctAnswer: String(getGcd(num1, num2)),
  }
}

const runGcdGame = () => runGame(description, getRound)

export default runGcdGame
