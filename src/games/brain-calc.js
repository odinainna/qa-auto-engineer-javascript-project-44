import runGame from '../index.js'
import { getRandomNumber } from '../utils.js'

const description = 'What is the result of the expression?'

const operators = ['+', '-', '*']

const calculate = (num1, num2, operator) => {
  switch (operator) {
    case '+':
      return num1 + num2
    case '-':
      return num1 - num2
    default:
      return num1 * num2
  }
}

const getRound = () => {
  const num1 = getRandomNumber(1, 50)
  const num2 = getRandomNumber(1, 50)
  const operator = operators[getRandomNumber(0, operators.length - 1)]

  return {
    question: `${num1} ${operator} ${num2}`,
    correctAnswer: String(calculate(num1, num2, operator)),
  }
}

const runCalcGame = () => runGame(description, getRound)

export default runCalcGame
