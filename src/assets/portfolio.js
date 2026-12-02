(() => {
  const galleries = window.__GALLERIES__ || {};
  const zh = window.__ZH__ || {};
  const stageFrame = document.querySelector(".stage-frame");
  const stageImage = document.querySelector(".stage-image");
  const stageCaption = document.getElementById("stage-caption");
  const stageTabs = Array.from(document.querySelectorAll("[data-stage-index]"));
  const dialog = document.querySelector(".shot-dialog");
  const dialogImage = dialog?.querySelector("img");
  const dialogTitle = dialog?.querySelector(".dialog-title");
  const dialogCount = dialog?.querySelector(".dialog-count");
  const dialogCaption = dialog?.querySelector(".dialog-caption");
  const prevButton = dialog?.querySelector(".prev");
  const nextButton = dialog?.querySelector(".next");

  let currentStageIndex = 0;
  let activeGalleryName = "";
  let activeGallery = [];
  let activeIndex = 0;

  function isZh() {
    return window.__CURRENT_LANG__ === "zh";
  }

  function getShotCaption(index, fallback) {
    return isZh() && zh["shot.alt." + index] ? zh["shot.alt." + index] : fallback;
  }

  function getShotLabel(index, fallback) {
    return isZh() && zh["shot.label." + index] ? zh["shot.label." + index] : fallback;
  }

  const flagshipShots = galleries["Agent Pad"] || [];

  function selectStageShot(index) {
    const shot = flagshipShots[index];
    if (!shot || !stageImage || !stageFrame) return;
    currentStageIndex = index;
    stageImage.src = shot.src;
    stageImage.alt = getShotCaption(index, shot.alt);
    if (shot.width) stageImage.width = shot.width;
    if (shot.height) stageImage.height = shot.height;
    stageFrame.dataset.index = String(index);
    if (stageCaption) stageCaption.textContent = getShotCaption(index, shot.alt);
    stageTabs.forEach((tab, idx) => {
      const active = idx === index;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectStageShot(Number(tab.dataset.stageIndex || 0)));
  });

  window.addEventListener("site:langchange", () => {
    const activeShot = flagshipShots[currentStageIndex];
    if (activeShot && stageCaption) {
      stageCaption.textContent = getShotCaption(currentStageIndex, activeShot.alt);
    }
  });

  function showShot() {
    const shot = activeGallery[activeIndex];
    if (!shot || !dialogImage || !dialogCaption) return;
    const isFlagship = activeGalleryName === "Agent Pad";
    const caption = isFlagship ? getShotCaption(activeIndex, shot.alt) : shot.alt;
    const label = isFlagship ? getShotLabel(activeIndex, shot.label) : shot.label;
    dialogImage.src = shot.src;
    dialogImage.alt = caption;
    if (dialogTitle) dialogTitle.textContent = label ? activeGalleryName + " · " + label : activeGalleryName;
    if (dialogCount) dialogCount.textContent = activeGallery.length > 1 ? (activeIndex + 1) + " / " + activeGallery.length : "";
    dialogCaption.textContent = caption;
    const hasMultiple = activeGallery.length > 1;
    if (prevButton) prevButton.hidden = !hasMultiple;
    if (nextButton) nextButton.hidden = !hasMultiple;
  }

  document.querySelectorAll("[data-gallery]").forEach((button) => {
    button.addEventListener("click", () => {
      activeGalleryName = button.dataset.gallery || "";
      activeGallery = galleries[activeGalleryName] || [];
      activeIndex = Number(button.dataset.index || 0);
      showShot();
      dialog?.showModal();
    });
  });

  function stepShot(delta) {
    if (activeGallery.length <= 1) return;
    activeIndex = (activeIndex + delta + activeGallery.length) % activeGallery.length;
    showShot();
  }

  prevButton?.addEventListener("click", () => stepShot(-1));
  nextButton?.addEventListener("click", () => stepShot(1));

  dialog?.addEventListener("keydown", (event) => {
    if (!dialog.open || activeGallery.length <= 1) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepShot(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepShot(1);
    }
  });

  if (dialog && !("closedBy" in HTMLDialogElement.prototype)) {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    });
  }
})();
