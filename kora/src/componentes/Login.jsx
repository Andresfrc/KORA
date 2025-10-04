export default function Login({handleSubmit, setEmail, setPass, Email, Pass}) {
    return(
        <div className="auth-container">
            <div className="auth-card">
                <h1>🔐 Iniciar Sesión</h1>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor='email'>Email</label>
                        <input 
                            value={Email}
                            required
                            type="email" 
                            name="Email" 
                            id="email" 
                            onChange={(e) => setEmail(e.target.value)}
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
                            onChange={(e) => setPass(e.target.value)}
                        />
                    </div>
                    
                    <button type="submit">Iniciar Sesión</button>
                </form>
            </div>
        </div>
    )
}