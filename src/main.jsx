import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './index.css'
import App from './pages/layout/App.jsx'
import Home from './pages/home/Home.jsx'
import Drivers from './pages/drivers/Drivers.jsx'
import Trucks from './pages/trucks/Trucks.jsx'
import RegisterDriver from './pages/drivers/RegisterDriver.jsx'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Routes>
  <Route path="/" element={<App />}>

  <Route index element={<div>Welcome to the Styling Demo! Select FlexBox or Grid from the menu.</div>} />
        <Route path="home" element={<Home />} />
        <Route path="trucks" element={<Trucks />}/>
        <Route path="drivers" element={<Drivers />} />
        <Route path="registerdriver" element={<RegisterDriver />}/>
  </Route>
  </Routes>
  </BrowserRouter>
)
