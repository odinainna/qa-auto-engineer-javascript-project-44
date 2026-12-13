import runGame from '../index.js'
import { getRandomNumber } from '../utils.js'

const description = 'What number is missing in the progression?'

const getRound = () => {
  const length = getRandomNumber(5, 10)
  const start = getRandomNumber(1, 20)
  const step = getRandomNumber(1, 10)
  const hiddenIndex = getRandomNumber(0, length - 1)

  const progression = Array.from({ length }, (_, index) => start + index * step)
  const correctAnswer = String(progression[hiddenIndex])
  progression[hiddenIndex] = '..'

  return {
    question: progression.join(' '),
    correctAnswer,
  }
}

const runProgressionGame = () => runGame(description, getRound)

export default runProgressionGame
