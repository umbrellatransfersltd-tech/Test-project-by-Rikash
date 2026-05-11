/**
 * blog.js
 * ───────
 * Renders blog post cards on blog.html using data from posts-data.js.
 * Also handles the mobile nav toggle on every page.
 */

/* ── Mobile nav ─────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("navToggle");
  const nav    = document.getElementById("siteNav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
    });
  }

  /* ── Render blog listing ─────────────────────────────── */
  const featuredSlot = document.getElementById("featuredPost");
  const gridSlot     = document.getElementById("postsGrid");

  if (!featuredSlot || !gridSlot) return; // not on blog.html

  if (!window.POSTS || POSTS.length === 0) {
    gridSlot.innerHTML = `<p class="no-posts">No blog posts yet. Check back soon!</p>`;
    return;
  }

  // Sort newest first
  const sorted = [...POSTS].sort((a, b) => new Date(b.date) - new Date(a.date));
  const [featured, ...rest] = sorted;

  // ── Featured post ─────────────────────────────────────
  featuredSlot.innerHTML = `
    <a href="blog/${featured.slug}.html" class="featured-card">
      <div class="featured-image">
        <img src="${featured.coverImage}" alt="${escHtml(featured.title)}" loading="lazy">
        <span class="tag">${escHtml(featured.category)}</span>
      </div>
      <div class="featured-body">
        <div class="post-meta">
          <span>${formatDate(featured.date)}</span>
          <span class="dot">·</span>
          <span>${escHtml(featured.readTime)}</span>
        </div>
        <h2>${escHtml(featured.title)}</h2>
        <p>${escHtml(featured.excerpt)}</p>
        <div style="display:flex;align-items:center;justify-content:space-between;margin-top:auto;">
          <span style="font-size:.82rem;color:var(--muted);">${escHtml(featured.author)}</span>
          <span class="read-more">
            Read Article
            ${arrowSvg()}
          </span>
        </div>
      </div>
    </a>
  `;

  // ── Rest of posts ─────────────────────────────────────
  if (rest.length === 0) {
    gridSlot.closest(".posts-section").style.display = "none";
    return;
  }

  gridSlot.innerHTML = rest.map(post => `
    <a href="blog/${post.slug}.html" class="blog-card">
      <div class="card-image">
        <img src="${post.coverImage}" alt="${escHtml(post.title)}" loading="lazy">
        <span class="tag">${escHtml(post.category)}</span>
      </div>
      <div class="card-body">
        <div class="post-meta">
          <span>${formatDate(post.date)}</span>
          <span class="dot">·</span>
          <span>${escHtml(post.readTime)}</span>
        </div>
        <h3>${escHtml(post.title)}</h3>
        <p>${escHtml(post.excerpt)}</p>
        <div class="card-footer">
          <span class="author">${escHtml(post.author)}</span>
          <span class="read-more">Read More ${arrowSvg()}</span>
        </div>
      </div>
    </a>
  `).join("");
});

/* ── Helpers ─────────────────────────────────────────────── */
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });
}

function escHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function arrowSvg() {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <polyline points="9 18 15 12 9 6"></polyline>
  </svg>`;
}
