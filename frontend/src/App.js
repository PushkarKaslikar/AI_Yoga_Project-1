import React from 'react'
import { BrowserRouter as Router, Route, Routes} from 'react-router-dom'

import Home from './pages/Home/Home'
import Yoga1 from './pages/Yoga1/Yoga1'
import Yoga2 from './pages/Yoga2/Yoga2'
import Yoga3 from './pages/Yoga3/Yoga3'
import Yoga4 from './pages/Yoga4/Yoga4'
import Yoga5 from './pages/Yoga5/Yoga5'
import Yoga6 from './pages/Yoga6/Yoga6'
import Yoga7 from './pages/Yoga7/Yoga7'
import Mob_Yoga1 from './pages/Mob_Yoga1/Mob_Yoga1'
import Mob_Yoga2 from './pages/Mob_Yoga2/Mob_Yoga2'
import Mob_Yoga3 from './pages/Mob_Yoga3/Mob_Yoga3'
import Mob_Yoga4 from './pages/Mob_Yoga4/Mob_Yoga4'
import Mob_Yoga5 from './pages/Mob_Yoga5/Mob_Yoga5'
import Mob_Yoga6 from './pages/Mob_Yoga6/Mob_Yoga6'
import Mob_Yoga7 from './pages/Mob_Yoga7/Mob_Yoga7'
import About from './pages/About/About'
import Tutorials from './pages/Tutorials/Tutorials'

import './App.css'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/yoga1' element={<Yoga1 />} />
        <Route path='/yoga2' element={<Yoga2 />} />
        <Route path='/yoga3' element={<Yoga3 />} />
        <Route path='/yoga4' element={<Yoga4 />} />
        <Route path='/yoga5' element={<Yoga5 />} />
        <Route path='/yoga6' element={<Yoga6 />} />
        <Route path='/yoga7' element={<Yoga7 />} />
        <Route path='/Mob_Yoga1' element={<Mob_Yoga1 />} />
        <Route path='/Mob_Yoga2' element={<Mob_Yoga2 />} />
        <Route path='/Mob_Yoga3' element={<Mob_Yoga3 />} />
        <Route path='/Mob_Yoga4' element={<Mob_Yoga4 />} />
        <Route path='/Mob_Yoga5' element={<Mob_Yoga5 />} />
        <Route path='/Mob_Yoga6' element={<Mob_Yoga6 />} />
        <Route path='/Mob_Yoga7' element={<Mob_Yoga7 />} />
        <Route path='/about' element={<About />} />
        <Route path='/tutorials' element={<Tutorials />} />
      </Routes>
    </Router>
  )
}


