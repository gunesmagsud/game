import { useState } from 'react'
import './App.css'

function App() {
  const [adam, setAdam] = useState('Seçim edin:')
  const [robot, setRobot] = useState('')
  const [netice, setNetice] = useState('')
  
  const siyahi = ['Daş', 'Kağız', 'Qayçı']

  const oyna = (secim) => {
    const robotunSecimi = siyahi[Math.floor(Math.random() * 3)]
    setAdam(secim)
    setRobot(robotunSecimi)

    if (secim === robotunSecimi) {
      setNetice("Bərabərlik!")
    } else if (
      (secim === 'Qayçı' && robotunSecimi === 'Kağız') ||
      (secim === 'Daş' && robotunSecimi === 'Qayçı') ||
      (secim === 'Kağız' && robotunSecimi === 'Daş')
    ) {
      setNetice("Sən Qalib Gəldin! 🎉")
    } else {
      setNetice("Kompyuter Qalib Gəldi! 🤖")
    }
  }

  return (
    <div className="container">
      <h1>Daş-Kağız-Qayçı</h1>
      
      <div className="game-box">
        <div className="buttons">
          <button onClick={() => oyna('Daş')}>🪨 Daş</button>
          <button onClick={() => oyna('Kağız')}>📄 Kağız</button>
          <button onClick={() => oyna('Qayçı')}>✂️ Qayçı</button>
        </div>

        <div className="results">
          <h3>Sən: <span>{adam}</span></h3>
          <h3>Kompyuter: <span>{robot}</span></h3>
          <h2 className="final-msg">{netice}</h2>
        </div>
      </div>
    </div>
  )
}

export default App