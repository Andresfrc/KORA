import { Link } from "react-router-dom"

export default function Registro({handleSubmit,setNombre,setEmail,setPass,Email,Nombre,Pass}){
    return(
        <div className="auth-container">
            <div className="auth-card">
                <h1>✨ Registro</h1>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor='nom'>Nombre</label>
                        <input 
                            value={Nombre} 
                            required 
                            type="text" 
                            name="Nom" 
                            id="nom" 
                            onChange={(e)=>setNombre(e.target.value)} 
                        />
                    </div>
                    
                    <div>
                        <label htmlFor='email'>Email</label>
                        <input 
                            value={Email} 
                            required 
                            type="email" 
                            name="Email" 
                            id="email" 
                            onChange={(e)=>setEmail(e.target.value)}
                        />
                    </div>
                    
                    <div>
                        <label htmlFor='pass'>Contraseña</label>
                        <input 
                            value={Pass} 
                            required 
                            type="password" 
                            name="Pass" 
                            id="pass" 
                            onChange={(e)=>setPass(e.target.value)}
                        />
                    </div>
                    
                    <button type="submit">Crear Cuenta</button>
                </form>
                <p>
                    ¿Ya tienes una cuenta?
                    <Link to="/L">Inicia sesión aquí</Link>
                </p>
            </div>
        </div>
    )
}