
import { Route, Routes } from 'react-router-dom'
import './App.css'
import MenuPage from './components/MenuPage'
import ContactPage from './components/ContactPage'
import ReservationPage from './components/ReservationPage'

function App() {


  return (
<>
<Routes>

<Route path="/" element={<MenuPage />} />
<Route path="/contact" element={<ContactPage />} />
<Route path="/reservation" element={<ReservationPage />} />

</Routes>

</>

)
}

export default App
