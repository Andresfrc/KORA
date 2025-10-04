import { useState, useEffect } from "react"
import { useUser } from "../contexto/UserContext"
import { useComentarios } from "./ComentariosLogica"
import Inicio from "../componentes/Inicio"

export default function InicioLogica() {
    const [posts, setPosts] = useState([])
    const [contenido, setContenido] = useState('')
    const [postsConLike, setPostsConLike] = useState([])
    const [loadingLike, setLoadingLike] = useState(false)
    const { usuario, logout } = useUser()

    // Hook de comentarios
    const {
        postComentariosAbierto,
        comentariosPorPost,
        cargandoComentariosPorPost,
        nuevoComentarioPorPost,
        handleToggleComentarios,
        setNuevoComentarioPorPost,
        handleAgregarComentario,
        handleEliminarComentario
    } = useComentarios(usuario, posts, setPosts)

    useEffect(() => {
        cargarPosts()
        if (usuario) {
            cargarLikesUsuario()
        }
    }, [usuario])

    const cargarPosts = async () => {
        try {
            const res = await fetch('http://localhost:8000/posts')
            const data = await res.json()
            if (data.success) {
                setPosts(data.posts)
            }
        } catch(err) {
            console.error('Error al cargar posts:', err)
        }
    }

    const cargarLikesUsuario = async () => {
        try {
            const res = await fetch(`http://localhost:8000/posts/likes/${usuario.id}`)
            const data = await res.json()
            if (data.success) {
                setPostsConLike(data.posts_con_like)
            }
        } catch(err) {
            console.error('Error al cargar likes:', err)
        }
    }

    const handleLike = async (id_post) => {
        if (!usuario) {
            alert('Debes iniciar sesión para dar like')
            return
        }

        setLoadingLike(true)

        try {
            const res = await fetch(`http://localhost:8000/posts/${id_post}/like`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id_usuario: usuario.id })
            })

            const data = await res.json()

            if (res.ok) {
                if (data.accion === 'agregado') {
                    setPostsConLike([...postsConLike, id_post])
                    setPosts(posts.map(post => 
                        post.id_post === id_post 
                            ? {...post, total_likes: post.total_likes + 1}
                            : post
                    ))
                } else {
                    setPostsConLike(postsConLike.filter(id => id !== id_post))
                    setPosts(posts.map(post => 
                        post.id_post === id_post 
                            ? {...post, total_likes: post.total_likes - 1}
                            : post
                    ))
                }
            } else {
                alert(data.message)
            }
        } catch(err) {
            console.error('Error al dar like:', err)
            alert('Error al procesar el like')
        } finally {
            setLoadingLike(false)
        }
    }

    const handleCrearPost = async (e) => {
        e.preventDefault()
        
        if (!contenido.trim()) {
            alert('Escribe algo antes de publicar')
            return
        }

        const data = {
            id_usuario: usuario.id,
            contenido: contenido
        }

        try {
            const res = await fetch('http://localhost:8000/posts/crear', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            })

            const resData = await res.json()

            if (res.ok) {
                alert(resData.message)
                setContenido('')
                cargarPosts()
            } else {
                alert(resData.message)
            }
        } catch(err) {
            console.error(err)
            alert('Error al crear el post')
        }
    }

    const handleLogout = () => {
        logout()
        window.location.href = '/L'
    }

    return (
        <Inicio
            usuario={usuario}
            handleLogout={handleLogout}
            posts={posts}
            contenido={contenido}
            setContenido={setContenido}
            handleCrearPost={handleCrearPost}
            handleLike={handleLike}
            postsConLike={postsConLike}
            loadingLike={loadingLike}
            postComentariosAbierto={postComentariosAbierto}
            handleToggleComentarios={handleToggleComentarios}
            comentariosPorPost={comentariosPorPost}
            cargandoComentariosPorPost={cargandoComentariosPorPost}
            nuevoComentarioPorPost={nuevoComentarioPorPost}
            setNuevoComentarioPorPost={setNuevoComentarioPorPost}
            handleAgregarComentario={handleAgregarComentario}
            handleEliminarComentario={handleEliminarComentario}
        />
    )
}