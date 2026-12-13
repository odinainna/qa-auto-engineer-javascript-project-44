import runGame from '../index.js'
import { getRandomNumber } from '../utils.js'

const description = 'Answer "yes" if given number is prime. Otherwise answer "no".'

const isPrime = (number) => {
  if (number < 2) {
    return false
  }

  for (let divisor = 2; divisor * divisor <= number; divisor += 1) {
    if (number % divisor === 0) {
      return false
    }
  }

  return true
}

const getRound = () => {
  const number = getRandomNumber(1, 100)

  return {
    question: String(number),
    correctAnswer: isPrime(number) ? 'yes' : 'no',
  }
}

const runPrimeGame = () => runGame(description, getRound)

export default runPrimeGame
