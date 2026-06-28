document.addEventListener('DOMContentLoaded', () => {
    const postsFeed = document.getElementById('postsFeed');
    const postBtn = document.getElementById('postBtn');
    const usernameInput = document.getElementById('usernameInput');
    const contentInput = document.getElementById('contentInput');

    // 1. Fetch and Display Posts
    async function loadPosts() {
        const response = await fetch('/api/posts');
        const posts = await response.json();
        postsFeed.innerHTML = '';

        posts.forEach(post => {
            const postCard = document.createElement('div');
            postCard.className = 'post-card';

            // Comments rendering
            const commentsHTML = post.comments.map(c => `<li>${c}</li>`).join('');

            postCard.innerHTML = `
                <h4>👤 ${post.username}</h4>
                <p class="post-content">${post.content}</p>
                <div class="post-actions">
                    <button class="like-btn" onclick="likePost(${post.id})">👍 Like (${post.likes})</button>
                </div>
                <div class="comments-section">
                    <h5>Comments</h5>
                    <ul class="comment-list">${commentsHTML}</ul>
                    <div class="comment-input-group">
                        <input type="text" id="commInput-${post.id}" placeholder="Write a comment...">
                        <button onclick="addComment(${post.id})">Reply</button>
                    </div>
                </div>
            `;
            postsFeed.appendChild(postCard);
        });
    }

    // 2. Create a New Post
    postBtn.addEventListener('click', async () => {
        const username = usernameInput.value.trim();
        const content = contentInput.value.trim();

        if (!username || !content) {
            alert('Please fill out both fields!');
            return;
        }

        const response = await fetch('/api/posts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, content })
        });

        if (response.ok) {
            contentInput.value = ''; // Input clear karein
            loadPosts(); // Feed refresh karein
        }
    });

    // 3. Like Post Function (Global Scope for inline onclick)
    window.likePost = async (id) => {
        const response = await fetch(`/api/posts/${id}/like`, { method: 'POST' });
        if (response.ok) {
            loadPosts();
        }
    };

    // 4. Add Comment Function (Global Scope for inline onclick)
    window.addComment = async (id) => {
        const input = document.getElementById(`commInput-${id}`);
        const comment = input.value.trim();

        if (!comment) return;

        const response = await fetch(`/api/posts/${id}/comment`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ comment })
        });

        if (response.ok) {
            loadPosts();
        }
    };

    // Initial Load
    loadPosts();
});