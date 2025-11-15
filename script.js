
const pages = document.querySelectorAll('.page');
const buttons = document.querySelectorAll('[data-target]');
const sparkLayer = document.getElementById('spark-layer');

// Page switch
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-target');
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById(target).classList.add('active');
  });
});

// Elements
const video = document.getElementById('video');
const canvas = document.getElementById('captureCanvas');
const previewImg = document.getElementById('previewImg');
const openCamBtn = document.getElementById('openCamBtn');
const captureBtn = document.getElementById('captureBtn');
const retakeBtn = document.getElementById('retakeBtn');
const analyzeBtn = document.getElementById('analyzeBtn');
const fileInput = document.getElementById('fileInput');
const paletteContainer = document.getElementById('paletteContainer');
const toneInfo = document.getElementById('toneInfo');
const toast = document.getElementById("toast");

// Toast Messages
const toastMessages = [
  "You’ll shine in this color 💫",
  "This shade loves your vibe 💖",
  "A perfect glow match 🌸",
  "Elegance suits you perfectly ✨",
  "You were born to wear this 💎"
];

// Camera
openCamBtn.addEventListener('click', async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
    video.style.display = 'block';
    captureBtn.disabled = false;
    retakeBtn.style.display = 'none';
  } catch {
    alert("Camera not accessible. Please allow permission or use upload option.");
  }
});

captureBtn.addEventListener('click', () => {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  canvas.getContext('2d').drawImage(video, 0, 0);
  previewImg.src = canvas.toDataURL();
  video.style.display = 'none';
  previewImg.style.display = 'block';
  analyzeBtn.disabled = false;
  retakeBtn.style.display = 'inline-block';
});

retakeBtn.addEventListener('click', () => {
  previewImg.style.display = 'none';
  video.style.display = 'block';
  analyzeBtn.disabled = true;
  retakeBtn.style.display = 'none';
});

// File upload
fileInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    previewImg.src = ev.target.result;
    previewImg.style.display = 'block';
    analyzeBtn.disabled = false;
  };
  reader.readAsDataURL(file);
});

// Analyze colors
analyzeBtn.addEventListener('click', () => {
  if (!previewImg.src) return;
  paletteContainer.innerHTML = "<p>Analyzing colors... 🎨</p>";

  const img = new Image();
  img.src = previewImg.src;
  img.onload = () => {
    const vibrant = new Vibrant(img);
    const swatches = vibrant.swatches();
    const colors = [];

    for (let sw in swatches) {
      if (swatches[sw]) colors.push(swatches[sw].getHex());
    }

    if (colors.length === 0)
      colors.push("#f4c2c2", "#f5deb3", "#deb887", "#c68642", "#8b5a2b");

    showPalette(colors.slice(0, 10)); // limit to 10
  };
});

// Show palette
function showPalette(colors) {
  paletteContainer.innerHTML = "";
  colors.slice(0,10).forEach(c => {
    const box = document.createElement("div");
    box.classList.add("color-box");
    box.style.background = c;
    box.addEventListener('mouseenter', () => showToast());
    paletteContainer.appendChild(box);
  });
}

// Toast logic
function showToast() {
  const msg = toastMessages[Math.floor(Math.random() * toastMessages.length)];
  toast.textContent = msg;
  toast.className = "show";
  setTimeout(() => toast.className = toast.className.replace("show", ""), 3000);
}
