import { useState } from 'react'
import { Routes, Route } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SaveConfig from './pages/SaveConfig'
import SaveSttConfig from './pages/SaveSttConfig';
import SaveLlmConfig from './pages/SaveLlmConfig';
import SaveTtsConfig from './pages/SaveTtsConfig';
import Home from './pages/Home';
import DeleteModel from './pages/DeleteModel';
import DeleteDemo from './pages/DeleteDemo';

function App() {

  return (
    <div className='container'>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/saveConfig" element={<SaveConfig />}></Route>
        <Route path="/saveSttConfig" element={<SaveSttConfig />}></Route>
        <Route path="/saveLlmConfig" element={<SaveLlmConfig />}></Route>
        <Route path="/saveTtsConfig" element={<SaveTtsConfig />}></Route>
        <Route path="/deleteModel" element={<DeleteModel />}></Route>
        <Route path="/deleteDemo" element={<DeleteDemo />}></Route>

        <Route path="*" element={<p>Fallback route: sidan hittades inte</p>} />
      </Routes>
    </div>
  )
}

export default App
