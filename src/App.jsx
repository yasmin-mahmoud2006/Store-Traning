
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import AdminMain from './pages/main'

function App() {
  
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/login' element= {<Login/>} />
          <Route path='/main' element={<AdminMain/>}/>
          <Route path='/' element={<AdminMain/>}/>
          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
