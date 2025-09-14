document.addEventListener('DOMContentLoaded', () => {
    const commentForm = document.getElementById('commentForm');
    const commentText = document.getElementById('commentText');
    const commentsContainer = document.getElementById('commentsContainer');

    // Load comments from local storage
    const loadComments = () => {
        const comments = JSON.parse(localStorage.getItem('comments')) || [];
        commentsContainer.innerHTML = '';
        comments.forEach(comment => {
            const commentElement = document.createElement('div');
            commentElement.classList.add('comment');
            commentElement.textContent = comment;
            commentsContainer.appendChild(commentElement);
        });
    };

    // Save comment to local storage
    const saveComment = (comment) => {
        const comments = JSON.parse(localStorage.getItem('comments')) || [];
        comments.push(comment);
        localStorage.setItem('comments', JSON.stringify(comments));
    };

    commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const comment = commentText.value.trim();
        if (comment) {
            saveComment(comment);
            loadComments();
            commentText.value = '';
        }
    });

    // Initial load of comments
    loadComments();
});