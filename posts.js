document.addEventListener('DOMContentLoaded', function() {
    const postsList = document.getElementById('posts-list');
    

    loadAndDisplayPosts();
    
    function loadAndDisplayPosts() {

        const posts = JSON.parse(localStorage.getItem('posts')) || [];
        

        if (posts.length === 0) {
            postsList.innerHTML = `
                <div class="posts-list-empty">
                    <p>No hay posts disponibles.</p>
                    <p><a href="index.html">Crear un nuevo post</a></p>
                </div>
            `;
            return;
        }
        

        const sortedPosts = posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        

        postsList.innerHTML = '';
        

        sortedPosts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'post-card';
            postElement.innerHTML = `
                <img src="${post.imageUrl || 'https://via.placeholder.com/300x200?text=Sin+imagen'}" 
                     alt="${post.title}" 
                     onerror="this.src='https://via.placeholder.com/300x200?text=Imagen+no+disponible'">
                <div class="post-content">
                    <h3>${post.title}</h3>
                    <p>${post.description}</p>
                    <button class="delete-btn" data-id="${post.id}">DELETE</button>
                </div>
            `;
            postsList.appendChild(postElement);
        });
        
        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', function() {
                const postId = Number(this.getAttribute('data-id'));
                if (confirm('¿Estás seguro de que quieres eliminar este post?')) {
                    deletePost(postId);
                }
            });
        });
    }
    
    function deletePost(postId) {

        let posts = JSON.parse(localStorage.getItem('posts')) || [];
        
        posts = posts.filter(post => post.id !== postId);
        
        localStorage.setItem('posts', JSON.stringify(posts));

        loadAndDisplayPosts();

        alert('Post eliminado exitosamente');
    }
});