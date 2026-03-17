/* Update these for your channel */
const CHANNEL_URL = "https://www.youtube.com/@PlatypusFN";
const SOCIALS = {
  tiktok: "https://www.tiktok.com/@platypusfn",
  twitter: "https://twitter.com/platypusfn",
};

/* Example YouTube video IDs (replace with your real uploads) */
const VIDEO_IDS = [
  "dQw4w9WgXcQ",
  "9bZkp7q19f0",
  "J---aiyznGQ",
  "e-ORhEE9VVg",
];

const VIDEO_TITLES = {
  dQw4w9WgXcQ: "Fortnite Highlights #1 (example)",
  "9bZkp7q19f0": "Creative Warmup Routine (example)",
  "J---aiyznGQ": "Short Clip / Funny Moment (example)",
  "e-ORhEE9VVg": "Ranked Endgame — Final Circle (example)",
};

function setYear() {
  const year = String(new Date().getFullYear());
  for (const el of document.querySelectorAll("[data-year]")) el.textContent = year;
}

function applyLinks() {
  for (const a of document.querySelectorAll("[data-channel-link]")) {
    a.setAttribute("href", CHANNEL_URL);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noreferrer noopener");
  }

  for (const a of document.querySelectorAll("[data-social]")) {
    const key = a.getAttribute("data-social");
    const href = SOCIALS[key];
    if (!href) continue;
    a.setAttribute("href", href);
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noreferrer noopener");
  }
}

function youtubeWatchUrl(videoId) {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
}

function createEmbed(videoId, title) {
  const iframe = document.createElement("iframe");
  iframe.loading = "lazy";
  iframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;
  iframe.title = title || "YouTube video";
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
    videoId
  )}?rel=0&modestbranding=1`;
  return iframe;
}

function renderFeatured() {
  const featured = VIDEO_IDS[0];
  const mount = document.querySelector("[data-featured-embed]");
  if (mount) {
    mount.textContent = "";
    mount.appendChild(createEmbed(featured, VIDEO_TITLES[featured]));
  }

  const open = document.querySelector("[data-featured-link]");
  if (open) {
    open.setAttribute("href", youtubeWatchUrl(featured));
    open.setAttribute("target", "_blank");
    open.setAttribute("rel", "noreferrer noopener");
  }
}

function renderLatestCards() {
  const grid = document.querySelector("[data-latest-grid]");
  if (!grid) return;

  grid.textContent = "";
  const latest = VIDEO_IDS.slice(0, 3);

  for (const videoId of latest) {
    const a = document.createElement("a");
    a.className = "video-card";
    a.href = youtubeWatchUrl(videoId);
    a.target = "_blank";
    a.rel = "noreferrer noopener";

    const thumb = document.createElement("div");
    thumb.className = "thumb";
    const play = document.createElement("div");
    play.className = "play";
    play.setAttribute("aria-hidden", "true");
    thumb.appendChild(play);

    const body = document.createElement("div");
    body.className = "video-card-body";
    const title = document.createElement("h3");
    title.className = "video-card-title";
    title.textContent = VIDEO_TITLES[videoId] || "New video";

    const meta = document.createElement("p");
    meta.className = "video-card-meta";
    meta.textContent = "Open on YouTube";

    body.appendChild(title);
    body.appendChild(meta);

    a.appendChild(thumb);
    a.appendChild(body);
    grid.appendChild(a);
  }
}

function renderEmbedGrid() {
  const grid = document.querySelector("[data-embed-grid]");
  if (!grid) return;

  grid.textContent = "";
  for (const videoId of VIDEO_IDS) {
    const card = document.createElement("article");
    card.className = "video-card";

    const frame = document.createElement("div");
    frame.className = "video-frame";
    frame.appendChild(createEmbed(videoId, VIDEO_TITLES[videoId]));

    const body = document.createElement("div");
    body.className = "video-card-body";

    const title = document.createElement("h3");
    title.className = "video-card-title";
    title.textContent = VIDEO_TITLES[videoId] || "Video";

    const meta = document.createElement("p");
    meta.className = "video-card-meta";
    meta.textContent = "YouTube • Embedded player";

    body.appendChild(title);
    body.appendChild(meta);

    card.appendChild(frame);
    card.appendChild(body);
    grid.appendChild(card);
  }
}

function themeInit() {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") {
    root.dataset.theme = saved;
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    root.dataset.theme = "light";
  }

  const buttons = document.querySelectorAll("[data-theme-toggle]");
  for (const btn of buttons) {
    btn.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      localStorage.setItem("theme", next);
    });
  }
}

function main() {
  setYear();
  applyLinks();
  themeInit();
  renderFeatured();
  renderLatestCards();
  renderEmbedGrid();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", main);
} else {
  main();
}
