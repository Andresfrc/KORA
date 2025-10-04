import ListaComentarios from './ListaComentarios'

const Post = ({ 
    post, 
    onLike, 
    usuarioActual, 
    hasLiked, 
    loading,
    mostrandoComentarios,
    onToggleComentarios,
    comentarios,
    cargandoComentarios,
    nuevoComentario,
    setNuevoComentario,
    onAgregarComentario,
    onEliminarComentario
}) => {
    return (
        <div className="post">
            <div className="post-header">
                <strong>{post.nombre}</strong>
                <span className="fecha">
                    {new Date(post.fecha_creacion).toLocaleString()}
                </span>
            </div>
            <p className="post-contenido">{post.contenido}</p>
            <div className="post-footer">
                <button 
                    onClick={() => onLike(post.id_post)}
                    disabled={loading || !usuarioActual}
                    className={`like-button ${hasLiked ? 'liked' : ''}`}
                >
                    {hasLiked ? '❤️' : '🤍'} {post.total_likes}
                </button>
                
                <button 
                    onClick={() => onToggleComentarios(post.id_post)}
                    className="comentarios-button"
                >
                    💬 {post.total_comentarios}
                </button>
            </div>

            {mostrandoComentarios && (
                cargandoComentarios ? (
                    <p>Cargando comentarios...</p>
                ) : (
                    <ListaComentarios
                        comentarios={comentarios}
                        onEliminar={onEliminarComentario}
                        usuarioActual={usuarioActual}
                        nuevoComentario={nuevoComentario}
                        setNuevoComentario={setNuevoComentario}
                        onAgregar={onAgregarComentario}
                        mostrarFormulario={true}
                    />
                )
            )}
        </div>
    )
}

export default Post