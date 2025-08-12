document.addEventListener('DOMContentLoaded', function() {
    const postForm = document.getElementById('post-form');

    postForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const imageUrl = document.getElementById('image-url').value;
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        
        if (!imageUrl || !title || !description) {
            alert('Por favor completa todos los campos');
            return;
        }
        
        const posts = JSON.parse(localStorage.getItem('posts')) || [];
        

        const newPost = {
            id: Date.now(), 
            imageUrl: imageUrl,
            title: title,
            description: description,
            createdAt: new Date().toISOString()
        };
        

        posts.push(newPost);
        

        localStorage.setItem('posts', JSON.stringify(posts));
        
        alert('Post creado exitosamente! Serás redirigido a la lista de posts.');
        
        setTimeout(() => {
            window.location.href = 'posts.html';
        }, 1000);
    });
});