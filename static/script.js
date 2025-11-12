document.getElementById('commentForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const videoUrl = document.getElementById('videoUrl').value.trim();
    const videoId = extractVideoId(videoUrl);
    
    if (!videoId) {
        showError('Invalid YouTube URL. Please enter a valid YouTube video link.');
        return;
    }
    
    await fetchComments(videoId);
});

function extractVideoId(url) {
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
        /^([a-zA-Z0-9_-]{11})$/
    ];
    
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) {
            return match[1];
        }
    }
    
    return null;
}

async function fetchComments(videoId) {
    const loadingIndicator = document.getElementById('loadingIndicator');
    const errorMessage = document.getElementById('errorMessage');
    const commentsSection = document.getElementById('commentsSection');
    const submitBtn = document.getElementById('submitBtn');
    
    loadingIndicator.classList.remove('hidden');
    errorMessage.classList.add('hidden');
    commentsSection.classList.add('hidden');
    submitBtn.disabled = true;
    
    try {
        const response = await fetch(`http://127.0.0.1:5000/youtube/comments/${videoId}`);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.error?.error?.message || 'Failed to fetch comments');
        }
        
        displayComments(data.comments, videoId);
    } catch (error) {
        showError(`Error: ${error.message}`);
    } finally {
        loadingIndicator.classList.add('hidden');
        submitBtn.disabled = false;
    }
}

function displayComments(comments, videoId) {
    const commentsSection = document.getElementById('commentsSection');
    const commentsList = document.getElementById('commentsList');
    const commentCount = document.getElementById('commentCount');
    
    if (comments.length === 0) {
        showError('No comments found for this video.');
        return;
    }
    
    commentsList.innerHTML = '';
    commentCount.textContent = `${comments.length} comments`;
    
    comments.forEach(comment => {
        const commentCard = document.createElement('div');
        commentCard.className = 'comment-card';
        
        commentCard.innerHTML = `
            <div class="comment-author">${escapeHtml(comment.author)}</div>
            <div class="comment-text">${escapeHtml(comment.comment)}</div>
        `;
        
        commentsList.appendChild(commentCard);
    });
    
    commentsSection.classList.remove('hidden');
}

function showError(message) {
    const errorMessage = document.getElementById('errorMessage');
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

let aValue = 34;
let bValue = 33;
let cValue = 33;

function renderPie() {
    const pie = document.getElementById('pieChart');
    const aEl = document.getElementById('valueA');
    const bEl = document.getElementById('valueB');
    const cEl = document.getElementById('valueC');
    if (!pie || !aEl || !bEl || !cEl) return;
    const total = aValue + bValue + cValue || 1;
    const aPerc = (aValue / total) * 100;
    const bPerc = (bValue / total) * 100;
    const cPerc = 100 - aPerc - bPerc;
    const aDeg = aPerc * 3.6;
    const bDeg = bPerc * 3.6;
    const stopA = aDeg;
    const stopB = aDeg + bDeg;
    pie.style.background = `conic-gradient(var(--colorA) 0 ${stopA}deg, var(--colorB) ${stopA}deg ${stopB}deg, var(--colorC) ${stopB}deg 360deg)`;
    aEl.textContent = `${Math.round(aPerc)}%`;
    bEl.textContent = `${Math.round(bPerc)}%`;
    cEl.textContent = `${Math.round(cPerc)}%`;
}

function initDashboard() {
    const section = document.getElementById('dashboardSection');
    if (section) section.classList.remove('hidden');
    renderPie();
    const btn = document.getElementById('dashboardBtn');
    if (btn) {
        btn.addEventListener('click', function() {
            const vA = Math.floor(Math.random() * 101);
            const vB = Math.floor(Math.random() * (101 - vA));
            const vC = 100 - vA - vB;
            aValue = vA;
            bValue = vB;
            cValue = vC;
            renderPie();
        });
    }
}

document.addEventListener('DOMContentLoaded', initDashboard);
