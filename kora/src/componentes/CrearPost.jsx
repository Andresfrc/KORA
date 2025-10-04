const CrearPost = ({ contenido, setContenido, handleSubmit }) => (
    <div className="crear-post">
        <h2>¿Qué está pasando?</h2>
        <form onSubmit={handleSubmit}>
            <textarea
                value={contenido}
                onChange={(e) => setContenido(e.target.value)}
                placeholder="Escribe algo..."
                maxLength="280"
                rows="3"
                required
            />
            <div className="footer-crear">
                <span>{contenido.length}/280</span>
                <button type="submit">Publicar</button>
            </div>
        </form>
    </div>
)

export default CrearPost