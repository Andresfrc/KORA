import { Link } from "react-router-dom"
import { FaHouse } from "react-icons/fa6"
import { CgProfile } from "react-icons/cg"

import { IoLogOut } from "react-icons/io5"

const Nav = ({ usuario, handleLogout }) => (
    <div className="aling">
        <Link to='/'><p className="text"><FaHouse /> Inicio</p></Link>
        
        {usuario ? (
            <>
                <Link to='/perfil'><p className="text"><CgProfile/> Perfil</p></Link>
                <p className="usuario-info">👤 {usuario.nombre}</p>
                <button onClick={handleLogout} className="text">
                    <IoLogOut /> Cerrar Sesión
                </button>
            </>
        ) : (
            <>
                <Link to='/Lr'><p className="text">Registrarse</p></Link>
                <Link to='/L'><p className="text">Iniciar Sesión</p></Link>
            </>
        )}
    </div>
)

export default Nav