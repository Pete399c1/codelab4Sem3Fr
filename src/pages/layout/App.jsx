import './App.css'
import { Outlet } from 'react-router'
import Header from '../../components/header/Header.jsx'

function App() {

  return (
    <div>
      <Header headers={[
        {title: "Home", url: "/home"}
      , {title: "Trucks", url: "/trucks"}
      , {title: "Drivers", url: "/drivers"}
      , {title: "RegisterDriver", url: "/registerdriver"}
    ]} />
      <Outlet />
    </div>
  )
}

export default App
