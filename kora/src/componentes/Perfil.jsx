import Nav from './Nav'
import Post from './Post'

const Perfil = ({ 
    usuario, 
    handleLogout, 
    posts = [], 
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
            {usuario && (
                <>
                    <h1>Perfil de {usuario.nombre}</h1>
                    <p>Email: {usuario.email}</p>
                    
                    <h2>Mis Posts ({posts.length})</h2>
                    <div className="posts-container">
                        {posts && posts.length === 0 ? (
                            <p>No has publicado nada aún</p>
                        ) : (
                            posts && posts.map(post => (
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
                </>
            )}
        </div>
    </div>
)

export default Perfil