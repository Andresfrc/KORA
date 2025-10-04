import Comentario from './Comentario'

const ListaComentarios = ({ 
    comentarios = [], 
    onEliminar, 
    usuarioActual,
    nuevoComentario,
    setNuevoComentario,
    onAgregar,
    mostrarFormulario
}) => (
    <div className="comentarios-seccion">
        {mostrarFormulario && usuarioActual && (
            <div className="agregar-comentario">
                <textarea
                    value={nuevoComentario}
                    onChange={(e) => setNuevoComentario(e.target.value)}
                    placeholder="Escribe un comentario..."
                    maxLength="280"
                    rows="2"
                />
                <div className="footer-comentario">
                    <span>{nuevoComentario.length}/280</span>
                    <button onClick={onAgregar} disabled={!nuevoComentario.trim()}>
                        Comentar
                    </button>
                </div>
            </div>
        )}
        
        {comentarios.length > 0 ? (
            <div className="lista-comentarios">
                {comentarios.map(comentario => (
                    <Comentario 
                        key={comentario.id_comentario}
                        comentario={comentario}
                        onEliminar={onEliminar}
                        usuarioActual={usuarioActual}
                    />
                ))}
            </div>
        ) : (
            mostrarFormulario && <p className="sin-comentarios">Sin comentarios aún</p>
        )}
    </div>
)

export default ListaComentarios