import { createContext, useState, useContext, useEffect } from 'react'

const UserContext = createContext()

export function UserProvider({ children }) {
    const [usuario, setUsuario] = useState(null)
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        const usuarioGuardado = localStorage.getItem('usuario')
        if (usuarioGuardado) {
            setUsuario(JSON.parse(usuarioGuardado))
        }
        setCargando(false)
    }, [])

    const login = (datosUsuario) => {
        setUsuario(datosUsuario)
        localStorage.setItem('usuario', JSON.stringify(datosUsuario))
    }

    const logout = () => {
        setUsuario(null)
        localStorage.removeItem('usuario')
    }

    return (
        <UserContext.Provider value={{ usuario, login, logout, cargando }}>
            {!cargando && children}
        </UserContext.Provider>
    )
}

export function useUser() {
    return useContext(UserContext)
}