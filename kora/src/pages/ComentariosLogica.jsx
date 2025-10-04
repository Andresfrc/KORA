import { useState } from "react"

export function useComentarios(usuario, posts, setPosts) {
    const [postComentariosAbierto, setPostComentariosAbierto] = useState(null)
    const [comentariosPorPost, setComentariosPorPost] = useState({})
    const [cargandoComentariosPorPost, setCargandoComentariosPorPost] = useState({})
    const [nuevoComentarioPorPost, setNuevoComentarioPorPostState] = useState({})

    const handleToggleComentarios = async (id_post) => {
        if (postComentariosAbierto === id_post) {
            setPostComentariosAbierto(null)
        } else {
            setPostComentariosAbierto(id_post)
            if (!comentariosPorPost[id_post]) {
                await cargarComentarios(id_post)
            }
        }
    }

    const cargarComentarios = async (id_post) => {
        setCargandoComentariosPorPost(prev => ({ ...prev, [id_post]: true }))
        try {
            const res = await fetch(`http://localhost:8000/posts/${id_post}/comentarios`)
            const data = await res.json()
            if (data.success) {
                setComentariosPorPost(prev => ({ ...prev, [id_post]: data.comentarios }))
            }
        } catch(err) {
            console.error('Error al cargar comentarios:', err)
        } finally {
            setCargandoComentariosPorPost(prev => ({ ...prev, [id_post]: false }))
        }
    }

    const setNuevoComentarioPorPost = (id_post, valor) => {
        setNuevoComentarioPorPostState(prev => ({ ...prev, [id_post]: valor }))
    }

    const handleAgregarComentario = async (id_post) => {
        if (!usuario) {
            alert('Debes iniciar sesión para comentar')
            return
        }

        const contenidoComentario = nuevoComentarioPorPost[id_post] || ''

        if (!contenidoComentario.trim()) {
            alert('Escribe algo antes de comentar')
            return
        }

        try {
            const res = await fetch(`http://localhost:8000/posts/${id_post}/comentarios`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id_usuario: usuario.id,
                    contenido: contenidoComentario
                })
            })

            const data = await res.json()

            if (res.ok) {
                setNuevoComentarioPorPost(id_post, '')
                cargarComentarios(id_post)
                // Actualizar contador en el post
                setPosts(posts.map(post => 
                    post.id_post === id_post 
                        ? {...post, total_comentarios: post.total_comentarios + 1}
                        : post
                ))
            } else {
                alert(data.message)
            }
        } catch(err) {
            console.error('Error al crear comentario:', err)
            alert('Error al crear comentario')
        }
    }

    const handleEliminarComentario = async (id_comentario) => {
        if (!confirm('¿Eliminar este comentario?')) return

        try {
            const res = await fetch(`http://localhost:8000/comentarios/${id_comentario}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id_usuario: usuario.id })
            })

            const data = await res.json()

            if (res.ok) {
                // Recargar comentarios del post abierto
                if (postComentariosAbierto) {
                    cargarComentarios(postComentariosAbierto)
                    // Actualizar contador
                    setPosts(posts.map(post => 
                        post.id_post === postComentariosAbierto 
                            ? {...post, total_comentarios: post.total_comentarios - 1}
                            : post
                    ))
                }
            } else {
                alert(data.message)
            }
        } catch(err) {
            console.error('Error al eliminar comentario:', err)
            alert('Error al eliminar comentario')
        }
    }

    return {
        postComentariosAbierto,
        comentariosPorPost,
        cargandoComentariosPorPost,
        nuevoComentarioPorPost,
        handleToggleComentarios,
        setNuevoComentarioPorPost,
        handleAgregarComentario,
        handleEliminarComentario
    }
}