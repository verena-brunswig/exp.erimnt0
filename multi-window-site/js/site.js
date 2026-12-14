// Navegación entre pantallas: el canvas de Hydra permanece intacto.
const screens = document.querySelectorAll(".screen");
document.querySelectorAll("[data-screen]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.screen;
    screens.forEach((screen) => screen.classList.toggle("active", screen.id === target));
  });
});

// Cierre de ventanas emergentes y ventanas de contenido.
document.addEventListener("click", (event) => {
  if (event.target.matches(".close-popup, .window-close")) {
    event.target.closest(".popup, .media-window, .text-panel")?.remove();
  }
});

// Arrastrar ventanas por su barra superior.
function makeDraggable(windowElement) {
  const handle = windowElement.querySelector(".window-bar");
  if (!handle) return;
  let startX = 0, startY = 0, startLeft = 0, startTop = 0, dragging = false;

  handle.addEventListener("pointerdown", (event) => {
    if (event.target.closest("button")) return;
    dragging = true;
    handle.setPointerCapture(event.pointerId);
    const rect = windowElement.getBoundingClientRect();
    const stageRect = windowElement.parentElement.getBoundingClientRect();
    startX = event.clientX;
    startY = event.clientY;
    startLeft = rect.left - stageRect.left;
    startTop = rect.top - stageRect.top;
    windowElement.style.zIndex = String(Date.now());
  });

  handle.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const stageRect = windowElement.parentElement.getBoundingClientRect();
    const maxLeft = Math.max(0, stageRect.width - windowElement.offsetWidth);
    const maxTop = Math.max(0, stageRect.height - 40);
    windowElement.style.left = `${Math.min(maxLeft, Math.max(0, startLeft + event.clientX - startX))}px`;
    windowElement.style.top = `${Math.min(maxTop, Math.max(0, startTop + event.clientY - startY))}px`;
  });

  const stopDragging = () => { dragging = false; };
  handle.addEventListener("pointerup", stopDragging);
  handle.addEventListener("pointercancel", stopDragging);
}

document.querySelectorAll(".media-window").forEach(makeDraggable);

const stage = document.getElementById("window-stage");
const upload = document.getElementById("media-upload");

function createMediaWindow(file) {
  const url = URL.createObjectURL(file);
  const article = document.createElement("article");
  article.className = "media-window";
  article.style.left = `${8 + Math.random() * 48}%`;
  article.style.top = `${8 + Math.random() * 45}%`;

  const bar = document.createElement("div");
  bar.className = "window-bar";
  const title = document.createElement("span");
  title.textContent = file.name;
  const close = document.createElement("button");
  close.className = "window-close";
  close.textContent = "×";
  close.setAttribute("aria-label", "Cerrar ventana");
  bar.append(title, close);

  let media;
  if (file.type.startsWith("image/")) {
    media = document.createElement("img");
    media.alt = file.name;
    media.src = url;
  } else if (file.type.startsWith("video/")) {
    media = document.createElement("video");
    media.src = url;
    media.controls = true;
    media.loop = true;
    media.autoplay = true;
    media.muted = true;
    media.playsInline = true;
  } else {
    URL.revokeObjectURL(url);
    return;
  }

  article.append(bar, media);
  stage.appendChild(article);
  makeDraggable(article);
  close.addEventListener("click", () => {
    URL.revokeObjectURL(url);
    article.remove();
  });
}

upload.addEventListener("change", (event) => {
  [...event.target.files].forEach(createMediaWindow);
  // Permite volver a seleccionar el mismo archivo.
  upload.value = "";
});

document.getElementById("add-text-window").addEventListener("click", () => {
  const article = document.createElement("article");
  article.className = "media-window";
  article.style.left = "28%";
  article.style.top = "22%";
  article.innerHTML = `
    <div class="window-bar"><span>new_fragment.txt</span><button class="window-close" aria-label="Cerrar">×</button></div>
    <div class="sample-content">NEW WINDOW<br>NEW THOUGHT<br>NEW SIGNAL</div>`;
  stage.appendChild(article);
  makeDraggable(article);
});

document.getElementById("reset-windows").addEventListener("click", () => {
  stage.querySelectorAll(".media-window").forEach((windowElement) => windowElement.remove());
});
