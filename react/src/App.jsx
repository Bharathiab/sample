import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import React from "./Component/React"
import KYC from "./Component/KYC"
import Updater from './Component/Updater'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <React/>
      <hr/>
      <KYC/>
      <hr/>
      <Updater/>
    </>
  )
}

export default App
