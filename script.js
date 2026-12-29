const C = window.PORTFOLIO || {};
const $ = (s) => document.querySelector(s);

if (C.about && $("#about")) { $("#about").textContent = C.about; $("#about").hidden = false; }
if (C.githubUrl && $("#github")) { $("#github").href = C.githubUrl; $("#github").hidden = false; }
document.querySelectorAll("[data-role]").forEach((el) => {
  const text = C.myRole && C.myRole[el.dataset.role];
  if (text) { el.querySelector("span").textContent = text; el.hidden = false; }
});

// Show documents and photos only once the file has been uploaded
const exists = (url) => fetch(url, { method: "HEAD" }).then((r) => r.ok).catch(() => false);
document.querySelectorAll("[data-file]").forEach(async (el) => {
  if (await exists(el.dataset.file)) el.hidden = false;
});
document.querySelectorAll("[data-photo]").forEach(async (el) => {
  if (await exists(el.dataset.photo)) { el.querySelector("img").src = el.dataset.photo; el.hidden = false; }
});

(async () => {
  const box = $("#video");
  if (!box) return;
  if (C.forkliftYouTubeId) {
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(C.forkliftYouTubeId);
    f.title = "Forklift demo video";
    f.allow = "fullscreen; picture-in-picture";
    box.replaceChildren(f);
  } else if (await exists("videos/forklift-demo.mp4")) {
    const v = document.createElement("video");
    v.src = "videos/forklift-demo.mp4";
    v.controls = true;
    v.preload = "metadata";
    box.replaceChildren(v);
  }
})();
