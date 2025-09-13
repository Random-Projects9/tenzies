import { useEffect, useState } from 'react'
import './App.css'
import Die from './components/Die'
import { nanoid } from 'nanoid';
import Confetti from 'react-confetti'


function App() {
  const [dice, setDice] = useState(generateAllNewDice())

  const gameWon = dice.every(die => die.isHeld) &&
    dice.every(die => die.value === dice[0].value)


  function rollDice() {
    if (!gameWon) {
      setDice(prevDice => prevDice.map(dice => dice.isHeld === false ? { ...dice, value: Math.ceil(Math.random() * 6) } : dice))
    } else {
      setDice(generateAllNewDice())
    }
  }

  useEffect(() => {
    const win = dice.forEach(d => {
      if (!d.isHeld === false) return false;
    })
  }, [dice])

  function generateAllNewDice() {
    return new Array(10)
      .fill(0)
      .map(() => ({
        value: Math.ceil(Math.random() * 6),
        isHeld: false,
        id: nanoid()
      }));
  }

  function hold(id) {
    setDice(prevDice => {
      return prevDice.map((dice => {
        return dice.id === id ? { ...dice, isHeld: !dice.isHeld } : dice
      }))
    })
  }

  const diceElements = dice.map(die => <Die key={die.id} value={die.value} isHeld={die.isHeld} hold={hold} id={die.id} />)


  return (
    <main className='main'>
      {gameWon && <Confetti />}
      <h1 className='title'>Tenzies</h1>
      <p className='instructions'>Roll until all dice are same click each die to freeze it at its current value between rolls</p>
      <div className="die-container">
        {diceElements}
      </div>

      <button className='roll-button' onClick={gameWon ? setDice(() => { generateAllNewDice() }) : rollDice}>
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  )
}

export default App
