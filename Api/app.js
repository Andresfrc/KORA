const express=require('express')
const bodyParser=require('body-parser')
const cors=require('cors')
const mysql=require('mysql2/promise')

var app=express()
app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:true}))

const db={
    host:'localhost',
    user:'root',
    password:'',
    database:'Kora'
}

app.post('/crear', async (req,res)=>{
    const {Nom,Email,Pass}=req.body
    let conect;
    try{
        conect= await mysql.createConnection(db)
        await conect.execute('INSERT INTO usuarios(nombre,email,password) VALUES(?,?,?)',[Nom,Email,Pass])
        return res.status(201).json({
            success:true,
            message:'Usuario Creado'
        })
    }
    catch(err){
        console.error(err)
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                success: false,
                message: 'El email ya etá registrado'
            });
        }
        return res.status(500).json({
            success: false,
            message: 'Error del servidor'
        });
    } finally {
        if (conect) await conect.end();
    }
})

app.post('/login', async (req, res) => {
    const { Email, Pass } = req.body
    let conect;
    
    try {
        conect = await mysql.createConnection(db)
        const [rows] = await conect.execute(
            'SELECT * FROM usuarios WHERE email = ?', 
            [Email]
        )
        
        if (rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Email o contraseña incorrectos'
            })
        }
        
        const usuario = rows[0]
        
        if (usuario.password !== Pass) {
            return res.status(401).json({
                success: false,
                message: 'Email o contraseña incorrectos'
            })
        }
        
        return res.status(200).json({
            success: true,
            message: 'Inicio de sesión exitoso',
            usuario: {
                id: usuario.id_usuario,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
        
    } catch(err) {
        console.error('Error en login:', err)
        return res.status(500).json({
            success: false,
            message: 'Error en el servidor'
        })
    } finally {
        if (conect) await conect.end()
    }
})

app.get('/posts', async (req, res) => {
    let conect;
    try {
        conect = await mysql.createConnection(db)
        const [rows] = await conect.execute(`
           SELECT 
                p.id_post,
                p.contenido,
                p.fecha_creacion,
                u.nombre,
                u.id_usuario,
                COALESCE(COUNT(DISTINCT l.id_like), 0) as total_likes,
                COALESCE(COUNT(DISTINCT c.id_comentario), 0) as total_comentarios
            FROM posts p
            INNER JOIN usuarios u ON p.id_usuario = u.id_usuario
            LEFT JOIN likes l ON p.id_post = l.id_post
            LEFT JOIN comentarios c ON p.id_post = c.id_post
            GROUP BY p.id_post, p.contenido, p.fecha_creacion, u.nombre, u.id_usuario
            ORDER BY p.fecha_creacion DESC
        `)
        
        return res.status(200).json({
            success: true,
            posts: rows
        })
    } catch(err) {
        console.error('Error al obtener posts:', err)
        return res.status(500).json({
            success: false,
            message: 'Error al obtener posts'
        })
    } finally {
        if (conect) await conect.end()
    }
})


app.post('/posts/crear', async (req, res) => {
    const { id_usuario, contenido } = req.body
    let conect;
    
    if (!id_usuario || !contenido) {
        return res.status(400).json({
            success: false,
            message: 'Faltan datos requeridos'
        })
    }
    
    try {
        conect = await mysql.createConnection(db)
        await conect.execute(
            'INSERT INTO posts(id_usuario, contenido, fecha_creacion) VALUES(?, ?, NOW())',
            [id_usuario, contenido]
        )
        
        return res.status(201).json({
            success: true,
            message: 'Post creado exitosamente'
        })
    } catch(err) {
        console.error('Error al crear post:', err)
        return res.status(500).json({
            success: false,
            message: 'Error al crear el post'
        })
    } finally {
        if (conect) await conect.end()
    }
})


app.get('/posts/usuario/:id', async (req, res) => {
    const { id } = req.params
    let conect;
    
    try {
        conect = await mysql.createConnection(db)
        const [rows] = await conect.execute(`
           SELECT 
                p.id_post,
                p.contenido,
                p.fecha_creacion,
                u.nombre,
                u.id_usuario,
                COALESCE(COUNT(DISTINCT l.id_like), 0) as total_likes,
                COALESCE(COUNT(DISTINCT c.id_comentario), 0) as total_comentarios
            FROM posts p
            INNER JOIN usuarios u ON p.id_usuario = u.id_usuario
            LEFT JOIN likes l ON p.id_post = l.id_post
            LEFT JOIN comentarios c ON p.id_post = c.id_post
            WHERE p.id_usuario = ?
            GROUP BY p.id_post, p.contenido, p.fecha_creacion, u.nombre, u.id_usuario
            ORDER BY p.fecha_creacion DESC
        `, [id])
        
        return res.status(200).json({
            success: true,
            posts: rows
        })
    } catch(err) {
        console.error('Error al obtener posts del usuario:', err)
        return res.status(500).json({
            success: false,
            message: 'Error al obtener posts del usuario'
        })
    } finally {
        if (conect) await conect.end()
    }
})

app.post('/posts/:id/like', async (req, res) => {
    const { id } = req.params
    const { id_usuario } = req.body
    let conect;
    
    if (!id_usuario) {
        return res.status(400).json({
            success: false,
            message: 'Se requiere id de usuario'
        })
    }
    
    try {
        conect = await mysql.createConnection(db)
        
    
        const [likes] = await conect.execute(
            'SELECT * FROM likes WHERE id_post = ? AND id_usuario = ?',
            [id, id_usuario]
        )
        
        if (likes.length > 0) {
           
            await conect.execute(
                'DELETE FROM likes WHERE id_post = ? AND id_usuario = ?',
                [id, id_usuario]
            )
            
            return res.status(200).json({
                success: true,
                message: 'Like eliminado',
                accion: 'eliminado'
            })
        } else {
            
            await conect.execute(
                'INSERT INTO likes(id_post, id_usuario) VALUES(?, ?)',
                [id, id_usuario]
            )
            
            return res.status(201).json({
                success: true,
                message: 'Like agregado',
                accion: 'agregado'
            })
        }
        
    } catch(err) {
        console.error('Error al dar like:', err)
        return res.status(500).json({
            success: false,
            message: 'Error al procesar el like'
        })
    } finally {
        if (conect) await conect.end()
    }
})


app.get('/posts/likes/:id_usuario', async (req, res) => {
    const { id_usuario } = req.params
    let conect;
    
    try {
        conect = await mysql.createConnection(db)
        const [rows] = await conect.execute(
            'SELECT id_post FROM likes WHERE id_usuario = ?',
            [id_usuario]
        )
        
        const postsConLike = rows.map(row => row.id_post)
        
        return res.status(200).json({
            success: true,
            posts_con_like: postsConLike
        })
    } catch(err) {
        console.error('Error al obtener likes del usuario:', err)
        return res.status(500).json({
            success: false,
            message: 'Error al obtener likes'
        })
    } finally {
        if (conect) await conect.end()
    }
})



app.get('/posts/:id/comentarios', async (req, res) => {
    const { id } = req.params
    let conect;
    
    try {
        conect = await mysql.createConnection(db)
        const [rows] = await conect.execute(`
            SELECT 
                c.id_comentario,
                c.contenido,
                c.fecha_creacion,
                c.id_usuario,
                u.nombre
            FROM comentarios c
            INNER JOIN usuarios u ON c.id_usuario = u.id_usuario
            WHERE c.id_post = ?
            ORDER BY c.fecha_creacion DESC
        `, [id])
        
        return res.status(200).json({
            success: true,
            comentarios: rows
        })
    } catch(err) {
        console.error('Error al obtener comentarios:', err)
        return res.status(500).json({
            success: false,
            message: 'Error al obtener comentarios'
        })
    } finally {
        if (conect) await conect.end()
    }
})


app.post('/posts/:id/comentarios', async (req, res) => {
    const { id } = req.params
    const { id_usuario, contenido } = req.body
    let conect;
    
    if (!id_usuario || !contenido || !contenido.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Faltan datos requeridos'
        })
    }
    
    try {
        conect = await mysql.createConnection(db)
        await conect.execute(
            'INSERT INTO comentarios(id_post, id_usuario, contenido, fecha_creacion) VALUES(?, ?, ?, NOW())',
            [id, id_usuario, contenido.trim()]
        )
        
        return res.status(201).json({
            success: true,
            message: 'Comentario creado'
        })
    } catch(err) {
        console.error('Error al crear comentario:', err)
        return res.status(500).json({
            success: false,
            message: 'Error al crear comentario'
        })
    } finally {
        if (conect) await conect.end()
    }
})

app.delete('/comentarios/:id', async (req, res) => {
    const { id } = req.params
    const { id_usuario } = req.body
    let conect;
    
    try {
        conect = await mysql.createConnection(db)
        
        
        const [comentarios] = await conect.execute(
            'SELECT * FROM comentarios WHERE id_comentario = ? AND id_usuario = ?',
            [id, id_usuario]
        )
        
        if (comentarios.length === 0) {
            return res.status(403).json({
                success: false,
                message: 'No tienes permiso para eliminar este comentario'
            })
        }
        
        await conect.execute(
            'DELETE FROM comentarios WHERE id_comentario = ?',
            [id]
        )
        
        return res.status(200).json({
            success: true,
            message: 'Comentario eliminado'
        })
    } catch(err) {
        console.error('Error al eliminar comentario:', err)
        return res.status(500).json({
            success: false,
            message: 'Error al eliminar comentario'
        })
    } finally {
        if (conect) await conect.end()
    }
})





app.listen(8000,()=>{
    console.log("API OK")
})