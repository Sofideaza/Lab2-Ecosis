document.addEventListener('DOMContentLoaded', function() {
    const postsList = document.getElementById('posts-list');
    const API_URL = 'http://localhost:3000/posts';
    
    loadPosts();
    
    function loadPosts() {
        fetch(API_URL)
            .then(response => {
                if (!response.ok) throw new Error('Error en la respuesta del servidor');
                return response.json();
            })
            .then(posts => {
                displayPosts(posts);
            })
            .catch(error => {
                console.error('Error al cargar posts:', error);
                postsList.innerHTML = `
                    <div class="error-message">
                        <p>Error al cargar los posts. Verifica que:</p>
                        <ol>
                            <li>El servidor json-server esté corriendo</li>
                            <li>La URL sea correcta (${API_URL})</li>
                        </ol>
                        <button onclick="window.location.reload()">Reintentar</button>
                    </div>
                `;
            });
    }
    
    function displayPosts(posts) {
    postsList.innerHTML = '';
    
    if (posts.length === 0) {
        postsList.innerHTML = '<p>No hay posts disponibles. <a href="index.html">Crear un nuevo post</a></p>';
        return;
    }

    const formattedPosts = posts.map(post => ({
        id: post.id,
        imageUrl: post.imagelbr1 || post.imageUrl, 
        title: post.title,
        description: post.description,
        createdAt: post.createdtxt || post.createdAt
    })).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    formattedPosts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post-card';
        postElement.innerHTML = `
            <img src="${post.imageUrl || 'https://via.placeholder.com/300x200?text=Sin+imagen'}" 
                 alt="${post.title}" 
                 onerror="this.src='https://via.placeholder.com/300x200?text=Imagen+no+disponible'">
            <div class="post-content">
                <h3>${post.title}</h3>
                <p>${post.description || 'Descripción no disponible'}</p>
                <button class="delete-btn" data-id="${post.id}">DELETE</button>
            </div>
        `;
        postsList.appendChild(postElement);
    });
    
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() {
            const postId = this.getAttribute('data-id');
            if (confirm('¿Estás seguro de que quieres eliminar este post?')) {
                deletePost(postId);
            }
        });
    });
}
    
    function deletePost(postId) {
        fetch(`${API_URL}/${postId}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (!response.ok) throw new Error('Error al eliminar el post');
            loadPosts();
            alert('Post eliminado exitosamente');
        })
        .catch(error => {
            console.error('Error al eliminar post:', error);
            alert('No se pudo eliminar el post. Verifica la conexión con el servidor.');
        });
    }
});