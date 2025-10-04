import { BrowserRouter, Route, Routes } from "react-router-dom"
import { UserProvider } from './contexto/UserContext'
import Fregistro from "./pages/RgistroLogica.jsx"
import Llogin from "./pages/Llogin.jsx"
import PerfilLogica from "./pages/PerfilLogica.jsx"
import InicioLogica from "./pages/InicioLogica.jsx"
import './componentes/styles/App.css'

const App=()=>(
  <BrowserRouter>
  <UserProvider>
    <Routes>
      <Route path="/" element={<InicioLogica/>}/> 
      <Route path="/Lr" element={<Fregistro/>}/>
      <Route path="/L" element={<Llogin/>}/> 
      <Route path="/perfil" element={<PerfilLogica />} />
    </Routes>
    </UserProvider>
  </BrowserRouter>
)

export default App