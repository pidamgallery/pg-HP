(() => {
  const viewer = document.querySelector("#guide-viewer");
  if (!viewer || typeof viewer.showModal !== "function") return;

  const title = viewer.querySelector("#guide-viewer-title");
  const image = viewer.querySelector(".guide-image");
  const imageWindow = viewer.querySelector(".guide-image-window");
  const level = viewer.querySelector(".guide-level");
  const zoomOut = viewer.querySelector('[data-guide-step="-1"]');
  const zoomIn = viewer.querySelector('[data-guide-step="1"]');
  const portrait = matchMedia("(orientation: portrait) and (max-width: 767px)");
  const initialZoom = 150;
  const zoomStep = 50;
  const minimumZoom = 100;
  const maximumZoom = 500;
  let opener;
  let zoom = initialZoom;

  function setZoom(nextZoom) {
    const next = Math.min(maximumZoom, Math.max(minimumZoom, nextZoom));
    const factor = next / zoom;
    const left = imageWindow.scrollLeft * factor;
    const top = imageWindow.scrollTop * factor;
    zoom = next;
    image.style.setProperty("--guide-width", `${zoom}%`);
    level.value = `${zoom}%`;
    zoomOut.disabled = zoom === minimumZoom;
    zoomIn.disabled = zoom === maximumZoom;
    imageWindow.scrollTo(left, top);
  }

  document.querySelectorAll("a[data-guide-title]").forEach(link => {
    link.addEventListener("click", event => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();

      opener = link;
      title.textContent = link.dataset.guideTitle;
      image.alt = link.dataset.guideTitle;
      image.src = link.href;
      viewer.showModal();
      document.documentElement.classList.add("guide-viewer-open");
      setZoom(initialZoom);
      imageWindow.scrollTo(0, 0);
    });
  });

  zoomOut.addEventListener("click", () => setZoom(zoom - zoomStep));
  zoomIn.addEventListener("click", () => setZoom(zoom + zoomStep));

  viewer.addEventListener("close", () => {
    document.documentElement.classList.remove("guide-viewer-open");
    opener?.focus({preventScroll: true});
    opener = undefined;
  });

  portrait.addEventListener("change", () => {
    if (!portrait.matches && viewer.open) viewer.close();
  });
})();
