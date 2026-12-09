// Tabs: each section is a "tab". The URL hash (#film, #work...) picks which one shows,
// so links like saib2418.github.io/#film open straight to that tab.
const panels = document.querySelectorAll("[data-panel]");
const tabLinks = document.querySelectorAll("[data-tab]");

function showTab(name) {
  if (![...panels].some((p) => p.dataset.panel === name)) name = "about";
  panels.forEach((p) => (p.hidden = p.dataset.panel !== name));
  tabLinks.forEach((a) => {
    if (a.dataset.tab === name) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  window.scrollTo(0, 0);
  watchReveals();
}

window.addEventListener("hashchange", () => showTab(location.hash.slice(1)));

// Photos that don't exist yet: remove the broken image so the soft tile shows instead.
document.querySelectorAll(".tile img").forEach((img) => {
  const drop = () => img.remove();
  if (img.complete && img.naturalWidth === 0) drop();
  else img.addEventListener("error", drop);
});

// Featured vlog: if a YouTube ID is filled in, swap the placeholder for the real player.
document.querySelectorAll(".video[data-youtube-id]").forEach((box) => {
  const id = box.dataset.youtubeId.trim();
  if (!id) return;
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`;
  frame.title = "Latest vlog";
  frame.loading = "lazy";
  frame.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture";
  frame.allowFullscreen = true;
  box.replaceChildren(frame);
});

// Things with class="reveal" fade up as you scroll to them.
const observer =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              observer.unobserve(e.target);
            }
          }),
        { threshold: 0.15 }
      )
    : null;

function watchReveals() {
  document.querySelectorAll(".panel:not([hidden]) .reveal:not(.in)").forEach((el) => {
    if (observer) observer.observe(el);
    else el.classList.add("in");
  });
}

showTab(location.hash.slice(1));
