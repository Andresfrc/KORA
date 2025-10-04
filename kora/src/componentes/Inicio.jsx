import Nav from './Nav'
import CrearPost from './CrearPost'
import Post from './Post'

const Inicio = ({ 
    usuario, 
    handleLogout, 
    posts = [], 
    contenido, 
    setContenido, 
    handleCrearPost, 
    handleLike, 
    postsConLike = [], 
    loadingLike,
    postComentariosAbierto,
    handleToggleComentarios,
    comentariosPorPost,
    cargandoComentariosPorPost,
    nuevoComentarioPorPost,
    setNuevoComentarioPorPost,
    handleAgregarComentario,
    handleEliminarComentario
}) => (
    <div className="app-container">  
        <Nav usuario={usuario} handleLogout={handleLogout} />
        <div className="contenido-principal">  
            <h1>Posts!</h1>
            
            {usuario && (
                <CrearPost 
                    contenido={contenido}
                    setContenido={setContenido}
                    handleSubmit={handleCrearPost}
                />
            )}
            
            <div className="posts-container">
                {posts && posts.length === 0 ? (
                    <p>No hay posts aún. ¡Sé el primero en publicar!</p>
                ) : (
                    posts.map(post => (
                        <Post 
                            key={post.id_post} 
                            post={post}
                            onLike={handleLike}
                            usuarioActual={usuario}
                            hasLiked={postsConLike.includes(post.id_post)}
                            loading={loadingLike}
                            mostrandoComentarios={postComentariosAbierto === post.id_post}
                            onToggleComentarios={handleToggleComentarios}
                            comentarios={comentariosPorPost[post.id_post] || []}
                            cargandoComentarios={cargandoComentariosPorPost[post.id_post] || false}
                            nuevoComentario={nuevoComentarioPorPost[post.id_post] || ''}
                            setNuevoComentario={(valor) => setNuevoComentarioPorPost(post.id_post, valor)}
                            onAgregarComentario={() => handleAgregarComentario(post.id_post)}
                            onEliminarComentario={handleEliminarComentario}
                        />
                    ))
                )}
            </div>
        </div>
    </div>
)

export default Inicio