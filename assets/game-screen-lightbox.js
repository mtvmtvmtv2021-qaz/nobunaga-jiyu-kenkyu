/*
  ゲーム画面ライトボックス
  class="game-zoom" に 🔍 拡大ボタンを付け、プレイ中でもトグルできる
*/
(function () {
  const backdrop = document.createElement("div");
  backdrop.className = "game-screen-backdrop";
  backdrop.hidden = true;

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "game-screen-close";
  closeBtn.setAttribute("aria-label", "縮小");
  closeBtn.textContent = "×";
  closeBtn.hidden = true;

  document.body.appendChild(backdrop);
  document.body.appendChild(closeBtn);

  let activeTarget = null;
  let placeholder = null;

  function getToggleBtn(target) {
    return target ? target.querySelector(":scope > .game-zoom-toggle") : null;
  }

  function ensureToggleBtn(target) {
    let btn = getToggleBtn(target);
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "game-zoom-toggle";
      btn.setAttribute("aria-label", "画面を拡大");
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "🔍 拡大";
      target.appendChild(btn);
    }
    return btn;
  }

  function updateToggleLabel(target, expanded) {
    const btn = getToggleBtn(target);
    if (!btn) return;
    btn.textContent = expanded ? "🔍 縮小" : "🔍 拡大";
    btn.setAttribute("aria-label", expanded ? "画面を縮小" : "画面を拡大");
    btn.setAttribute("aria-pressed", expanded ? "true" : "false");
  }

  function openGameScreen(target) {
    if (activeTarget || !target || !target.classList.contains("game-zoom")) return;

    activeTarget = target;
    placeholder = document.createComment("game-zoom-placeholder");
    target.parentNode.insertBefore(placeholder, target);

    target.classList.add("game-zoom-active");
    document.body.appendChild(target);
    backdrop.hidden = false;
    closeBtn.hidden = false;
    document.body.classList.add("game-zoom-open");
    updateToggleLabel(target, true);
  }

  function closeGameScreen() {
    if (!activeTarget || !placeholder) return;

    const target = activeTarget;
    target.classList.remove("game-zoom-active");
    placeholder.parentNode.insertBefore(target, placeholder);
    placeholder.remove();
    placeholder = null;
    activeTarget = null;

    backdrop.hidden = true;
    closeBtn.hidden = true;
    document.body.classList.remove("game-zoom-open");
    updateToggleLabel(target, false);
  }

  function toggleGameScreen(target) {
    if (!target) return;
    if (activeTarget === target) {
      closeGameScreen();
    } else if (!activeTarget) {
      openGameScreen(target);
    }
  }

  document.querySelectorAll(".game-zoom").forEach(ensureToggleBtn);

  document.addEventListener("click", function (event) {
    const toggleBtn = event.target.closest(".game-zoom-toggle");
    if (toggleBtn) {
      event.preventDefault();
      event.stopPropagation();
      toggleGameScreen(toggleBtn.closest(".game-zoom"));
      return;
    }

    if (
      event.target === closeBtn ||
      event.target.closest(".game-screen-close")
    ) {
      closeGameScreen();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || !activeTarget) return;
    if (event.target && (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA")) return;
    closeGameScreen();
  });

  window.GameScreenZoom = {
    close: closeGameScreen,
    isOpen: function () { return !!activeTarget; }
  };
})();
