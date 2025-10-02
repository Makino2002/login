const container = document.getElementById("container");
const toggleBtn = document.getElementById("toggleBtn");
const toggleText = document.getElementById("toggleText");

toggleBtn.addEventListener("click", () => {
  const isSignIn = container.classList.contains("sign-in");
  if (isSignIn) {
    container.classList.remove("sign-in");
    container.classList.add("sign-up");
    toggleText.textContent = "Already have an account?";
    toggleBtn.textContent = "Sign In";
  } else {
    container.classList.remove("sign-up");
    container.classList.add("sign-in");
    toggleText.textContent = "Don't have an account?";
    toggleBtn.textContent = "Sign Up";
  }
});

/* Hiệu ứng bầu trời sao ngẫu nhiên */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
const numStars = 120;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createStar() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.6,
    dy: (Math.random() - 0.5) * 0.6,
    life: Math.random() * 400 + 200,
    opacity: Math.random(),
  };
}

for (let i = 0; i < numStars; i++) {
  stars.push(createStar());
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach((star, i) => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
    ctx.fill();

    // di chuyển ngẫu nhiên
    star.x += star.dx;
    star.y += star.dy;

    // giới hạn trong màn hình
    if (star.x < 0 || star.x > canvas.width) star.dx *= -1;
    if (star.y < 0 || star.y > canvas.height) star.dy *= -1;

    // nhấp nháy
    star.opacity += (Math.random() - 0.5) * 0.05;
    if (star.opacity < 0.1) star.opacity = 0.1;
    if (star.opacity > 1) star.opacity = 1;

    // giảm tuổi thọ
    star.life--;
    if (star.life <= 0) {
      stars[i] = createStar(); // sinh sao mới
    }
  });

  requestAnimationFrame(animateStars);
}
animateStars();
