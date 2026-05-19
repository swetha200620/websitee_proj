const feed = document.getElementById("feed");
const postBtn = document.getElementById("postBtn");
const postText = document.getElementById("postText");
const publishPostBtn = document.getElementById("publishPostBtn");
const modalPostText = document.getElementById("modalPostText");
const searchInput = document.getElementById("searchInput");
const mobileSearchInput = document.getElementById("mobileSearchInput");
const postCount = document.getElementById("postCount");
const likeCount = document.getElementById("likeCount");
const saveCount = document.getElementById("saveCount");

let likes = 0;
let saves = 0;

function updateStats() {
  postCount.textContent = document.querySelectorAll(".post-card").length;
  likeCount.textContent = likes;
  saveCount.textContent = saves;
}

function createPost(text) {
  const card = document.createElement("div");
  card.className = "card shadow-sm post-card mb-3";
  card.dataset.text = text.toLowerCase();

  card.innerHTML = `
    <div class="card-body">
      <div class="d-flex align-items-center mb-3">
        <div class="avatar avatar-sm me-2 bg-primary">Y</div>
        <div>
          <h6 class="mb-0">You</h6>
          <small class="text-muted">Just now</small>
        </div>
      </div>
      <p class="post-content mb-3"></p>
      <div class="d-flex gap-2 flex-wrap">
        <button class="btn btn-outline-danger btn-sm like-btn" type="button"><i class="bi bi-heart me-1"></i><span>Like</span></button>
        <button class="btn btn-outline-secondary btn-sm comment-btn" type="button"><i class="bi bi-chat-left-text me-1"></i><span>Comment</span></button>
        <button class="btn btn-outline-secondary btn-sm share-btn" type="button"><i class="bi bi-share me-1"></i><span>Share</span></button>
        <button class="btn btn-outline-warning btn-sm save-btn" type="button"><i class="bi bi-bookmark me-1"></i><span>Save</span></button>
        <button class="btn btn-outline-dark btn-sm delete-btn ms-auto" type="button"><i class="bi bi-trash me-1"></i>Delete</button>
      </div>
      <div class="mt-3 comment-box d-none">
        <input class="form-control form-control-sm" type="text" placeholder="Write a comment...">
      </div>
    </div>
  `;

  card.querySelector(".post-content").textContent = text;
  feed.prepend(card);
  updateStats();
}

function publish() {
  const text = (postText.value || modalPostText.value).trim();
  if (!text) return;
  createPost(text);
  postText.value = "";
  modalPostText.value = "";
  bootstrap.Modal.getInstance(document.getElementById("postModal"))?.hide();
}

postBtn.addEventListener("click", publish);
publishPostBtn.addEventListener("click", publish);

document.addEventListener("click", (e) => {
  const likeBtn = e.target.closest(".like-btn");
  const saveBtn = e.target.closest(".save-btn");
  const commentBtn = e.target.closest(".comment-btn");
  const shareBtn = e.target.closest(".share-btn");
  const deleteBtn = e.target.closest(".delete-btn");
  const followBtn = e.target.closest(".follow-btn");

  if (likeBtn) {
    likeBtn.classList.toggle("active-like");
    const liked = likeBtn.classList.contains("active-like");
    likeBtn.querySelector("span").textContent = liked ? "Liked" : "Like";
    likes += liked ? 1 : -1;
    updateStats();
  }

  if (saveBtn) {
    saveBtn.classList.toggle("active-save");
    const saved = saveBtn.classList.contains("active-save");
    saveBtn.querySelector("span").textContent = saved ? "Saved" : "Save";
    saves += saved ? 1 : -1;
    updateStats();
  }

  if (commentBtn) {
    const box = commentBtn.closest(".card-body").querySelector(".comment-box");
    box.classList.toggle("d-none");
  }

  if (shareBtn) {
    navigator.clipboard?.writeText(window.location.href);
    alert("Link copied to clipboard");
  }

  if (deleteBtn) {
    deleteBtn.closest(".post-card").remove();
    updateStats();
  }

  if (followBtn) {
    followBtn.classList.toggle("active-follow");
    followBtn.textContent = followBtn.classList.contains("active-follow") ? "Following" : "Follow";
  }
});

function filterPosts(query) {
  document.querySelectorAll(".post-card").forEach(card => {
    const text = card.dataset.text || "";
    card.style.display = text.includes(query.toLowerCase()) ? "" : "none";
  });
}

searchInput?.addEventListener("input", e => filterPosts(e.target.value));
mobileSearchInput?.addEventListener("input", e => filterPosts(e.target.value));

updateStats();