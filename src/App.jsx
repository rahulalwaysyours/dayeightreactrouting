import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Navigation } from './components/Navigation'
import Home from './pages/Home'
import Contact from './pages/Contact'
import UserProfile from './pages/UserProfile'
import Users from './pages/Users'
import NotFound from './pages/NotFound'
import About from './pages/About'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <div>
          <Navigation></Navigation>
          <main>
            <Routes>
              <Route path = '/' element = { <Home /> }></Route>
              <Route path = '/about' element = { <About /> }></Route>
              <Route path = '/contact' element = { <Contact /> }></Route>
              <Route path = '/userprofile' element = { <UserProfile /> }></Route>
              <Route path = '/users' element = { <Users /> }></Route>
              <Route path = '*' element = { <NotFound /> }></Route>
              <Route path = '/users/<:userId>' element = { <NotFound /> }></Route>
            </Routes>
          </main>
        </div>
      </Router>
    </>
  )
}

export default App
