import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Qoshish from './components/Qoshish'

function App() {
  return (
    <>
    <BrowserRouter>
    <header>
    <h1>Qarz Daftari</h1>
      <div className='adiv'>
      <Link className='a' to="/">Asosiy</Link>
      <Link className='a' to="qarz-qoshish">Qarz Qo'shish</Link>
      </div>
    </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="qarz-qoshish" element={<Qoshish />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
