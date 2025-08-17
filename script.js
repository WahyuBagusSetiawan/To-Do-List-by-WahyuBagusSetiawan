const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const progressFill = document.getElementById("progress-fill");
const progressText = document.getElementById("progress-text");
const dateBox = document.getElementById("date-box");

// Tanggal otomatis
const today = new Date();
const options = { weekday: "long", day: "numeric", month: "long" };
const parts = today.toLocaleDateString("en-GB", options).split(" ");
dateBox.innerHTML = `${parts[0]}<br>${parts[1]}<br>${parts[2]}`;

// Update progress
function updateProgress() {
  const tasks = document.querySelectorAll("#task-list li");
  const completed = document.querySelectorAll("#task-list li.completed");

  const total = tasks.length;
  const done = completed.length;

  let percent = total === 0 ? 0 : (done / total) * 100;
  progressFill.style.width = percent + "%";
  progressText.textContent = `${done} / ${total} tasks done`;
}

// Tambah task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Isi dulu sayang 😘");
    return;
  }

  const li = document.createElement("li");

  // Tambah animasi AOS di task baru
  li.setAttribute("data-aos", "fade-left");
  li.setAttribute("data-aos-duration", "800");
  li.setAttribute("data-aos-delay", "100");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    updateProgress();
  });

  const span = document.createElement("span");
  span.textContent = taskText;
  span.classList.add("text");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateProgress();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  taskInput.value = "";
  updateProgress();
  AOS.refresh();
}

// Enter key juga bisa
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
const numParticles = 100;
const maxDistance = 150;
const lineOpacity = 0.5;

// Buat partikel acak
for (let i = 0; i < numParticles; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 1,
    vy: (Math.random() - 0.5) * 1
  });
}

function update() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x <= 0 || p.x >= canvas.width) p.vx *= -1;
    if (p.y <= 0 || p.y >= canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = 'white';
    ctx.fill();
    
    for (let j = i + 1; j < particles.length; j++) {
      drawLine(p.x, p.y, particles[j].x, particles[j].y);
    }
  });

  requestAnimationFrame(update);
}

function drawLine(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.sqrt(dx * dx + dy * dy);

  if (dist < maxDistance) {
    ctx.strokeStyle = `rgba(255, 255, 255, ${lineOpacity * (1 - dist / maxDistance)})`;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
}

update();
