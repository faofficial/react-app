import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SaveConfig from './pages/SaveConfig'
import SaveSttConfig from './pages/SaveSttConfig';
import SaveLlmConfig from './pages/SaveLlmConfig';
import SaveTtsConfig from './pages/SaveTtsConfig';

function App() {

  return (
    <div className='container'>
      <Routes>
        <Route path="/" element={<SaveConfig />}></Route>
        <Route path="/saveSttConfig" element={<SaveSttConfig />}></Route>
        <Route path="/saveLlmConfig" element={<SaveLlmConfig />}></Route>
        <Route path="/saveTtsConfig" element={<SaveTtsConfig />}></Route>


        <Route path="*" element={<p>Fallback route: sidan hittades inte</p>} />
      </Routes>
    </div>
  )
}

export default App
