document.addEventListener('DOMContentLoaded', function() {
    const postForm = document.getElementById('post-form');
    const API_URL = 'http://localhost:3000/posts';

    postForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const imageUrl = document.getElementById('image-url').value;
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        
        if (!imageUrl || !title || !description) {
            alert('Por favor completa todos los campos');
            return;
        }
        
        fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
                imageUrl, 
                title, 
                description,
                createdAt: new Date().toISOString()
            })
        })
        .then(response => {
            if (!response.ok) throw new Error('Error en la respuesta del servidor');
            return response.json();
        })
        .then(() => {
            alert('Post creado exitosamente! Serás redirigido a la lista de posts.');
            setTimeout(() => {
                window.location.href = 'posts.html';
            }, 1000);
        })
        .catch(error => {
            console.error('Error al crear post:', error);
            alert('No se pudo crear el post. Verifica que el servidor esté corriendo.');
        });
    });
});