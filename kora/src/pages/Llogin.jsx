import { useState } from "react"
import Login from "../componentes/Login"
import { useNavigate } from "react-router-dom"
import { useUser } from "../contexto/UserContext"

export default function Llogin() {
    const [Email, setEmail] = useState('')
    const [Pass, setPass] = useState('')
    const navigate=useNavigate()
    const{ login }=useUser()

    const handleSubmit = async (e) => {
        e.preventDefault()
        
        const data = {
            Email: Email,
            Pass: Pass
        }
        
        try {
            const res = await fetch('http://localhost:8000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })

            const resData = await res.json()

            if (res.ok) {
                alert(resData.message)
                console.log('Usuario:', resData.usuario)
                login(resData.usuario)
                setEmail('')
                setPass('')
                navigate('/')

            } else {
                alert(resData.message)
            }
        } catch(err) {
            console.error(err)
            alert("Error de conexión con el servidor")
        }
    }

    return(
        <Login
            handleSubmit={handleSubmit}
            setEmail={setEmail}
            setPass={setPass}
            Email={Email}
            Pass={Pass}
        />
    )
}