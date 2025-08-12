document.addEventListener('DOMContentLoaded', function() {
    const postForm = document.getElementById('post-form');
    const postsList = document.getElementById('posts-list');

    const API_URL = 'http://localhost:3004/posts';
    let useMockData = false;
    

    const mockPosts = [
        {
            id: 1,
            imageUrl: 'https://i.pinimg.com/736x/0f/c2/34/0fc234b3eb17e221338f7fd420abc15b.jpg',
            title: 'Ejemplo Post 1',
            description: 'Esta es una descripción de ejemplo para el primer post.'
        },
        {
            id: 2,
            imageUrl: 'https://i.pinimg.com/736x/d3/6c/e0/d36ce01c2ff2642c1315082687354a22.jpg',
            title: 'Ejemplo Post 2',
            description: 'Esta es una descripción de ejemplo para el segundo post.'
        }
    ];
    

    loadPosts();
    

    postForm.addEventListener('submit', function(e) {
        e.preventDefault();
        

        const imageUrl = document.getElementById('image-url').value;
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        

        if (!imageUrl || !title || !description) {
            alert('Por favor completa todos los campos');
            return;
        }
        

        createPost(imageUrl, title, description);
        

        postForm.reset();
    });
    

    function loadPosts() {
        fetch(API_URL)
            .then(response => {
                if (!response.ok) throw new Error('API no disponible');
                return response.json();
            })
            .then(posts => {
                useMockData = false;
                displayPosts(posts);
            })
            .catch(error => {
                console.warn('Usando datos mockeados porque la API no está disponible:', error);
                useMockData = true;
                displayPosts(mockPosts);
            });
    }
    

    function displayPosts(posts) {
        postsList.innerHTML = '';
        
        if (posts.length === 0) {
            postsList.innerHTML = '<p>No hay posts disponibles.</p>';
            return;
        }
        

        const table = document.createElement('table');
        table.className = 'posts-table';
        

        for (let i = 0; i < posts.length; i += 3) {
            const row = document.createElement('tr');
            

            for (let j = 0; j < 3 && (i + j) < posts.length; j++) {
                const post = posts[i + j];
                const cell = document.createElement('td');
                cell.className = 'post-cell';
                
                cell.innerHTML = `
                    <div class="post-card">
                        ${post.imageUrl ? `<img src="${post.imageUrl}" alt="${post.title}">` : ''}
                        <h3>${post.title}</h3>
                        <p class="post-description">${post.description}</p>
                        <button class="delete-btn" data-id="${post.id}">DELETE</button>
                    </div>
                `;
                
                row.appendChild(cell);
            }
            
            table.appendChild(row);
        }
        
        postsList.appendChild(table);
        

        document.querySelectorAll('.delete-btn').forEach(button => {
            button.addEventListener('click', function() {
                if (confirm('¿Estás seguro de que quieres eliminar este post?')) {
                    const postId = this.getAttribute('data-id');
                    deletePost(postId);
                }
            });
        });
    }
    

    function createPost(imageUrl, title, description) {
        if (useMockData) {

            const newPost = {
                id: mockPosts.length + 1,
                imageUrl,
                title,
                description
            };
            mockPosts.push(newPost);
            displayPosts(mockPosts);
            alert('Post creado exitosamente (datos mockeados)');
            return;
        }

        fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ imageUrl, title, description })
        })
        .then(response => {
            if (!response.ok) throw new Error('Error en la respuesta del servidor');
            return response.json();
        })
        .then(() => {
            loadPosts();
            alert('Post creado exitosamente');
        })
        .catch(error => {
            console.error('Error al crear post:', error);
            alert('No se pudo crear el post. Mostrando datos mockeados.');
            useMockData = true;
            createPost(imageUrl, title, description);
        });
    }
    

    function deletePost(postId) {
        if (useMockData) {

            const index = mockPosts.findIndex(post => post.id == postId);
            if (index !== -1) {
                mockPosts.splice(index, 1);
            }
            displayPosts(mockPosts);
            alert('Post eliminado (datos mockeados)');
            return;
        }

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
            alert('No se pudo eliminar el post. Mostrando datos mockeados.');
            useMockData = true;
            deletePost(postId); 
        });
    }
});