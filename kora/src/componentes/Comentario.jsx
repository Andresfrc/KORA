const Comentario = ({ comentario, onEliminar, usuarioActual }) => {
    const esPropio = usuarioActual && comentario.id_usuario === usuarioActual.id

    return (
        <div className="comentario">
            <div className="comentario-header">
                <strong>{comentario.nombre}</strong>
                <span className="fecha">
                    {new Date(comentario.fecha_creacion).toLocaleString()}
                </span>
            </div>
            <p className="comentario-contenido">{comentario.contenido}</p>
            {esPropio && (
                <button 
                    onClick={() => onEliminar(comentario.id_comentario)}
                    className="btn-eliminar-comentario"
                >
                    🗑️ Eliminar
                </button>
            )}
        </div>
    )
}

export default Comentario