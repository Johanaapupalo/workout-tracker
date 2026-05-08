import { useState } from 'react'
import Button from './components/Button'
import Statistics from './components/Statistics'

function App() {
  const [cardio, setCardio] = useState(0)
  const [strength, setStrength] = useState(0)
  const [restDay, setRestDay] = useState(0)

  const incrementCardio = () => setCardio(cardio + 1)
  console.log("cardio clicked", cardio)
  const incrementStrength = () => setStrength(strength + 1)
  console.log("strength clicked", strength)
  const incrementRestDay = () => setRestDay(restDay + 1)
  console.log("rest day clicked", restDay)

  return (
    <div>
      <h1>Workout Tracker</h1>
      <Button handleClick={incrementCardio} text="Cardio" />
      <Button handleClick={incrementStrength} text="Strength" />
      <Button handleClick={incrementRestDay} text="Rest Day" />
      <Statistics cardio={cardio} strength={strength} restDay={restDay} />
    </div>
  )
}

export default App
