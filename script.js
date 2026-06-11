function showTime() {
  const now = new Date();
  const time = now.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  document.getElementById("currentTime").textContent = time;
}

const themeBtn = document.getElementById("themeBtn");
const topBtn = document.getElementById("topBtn");
const highlightBtn = document.getElementById("highlightBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light")
    ? "Modo Escuro"
    : "Modo Claro";
});

highlightBtn.addEventListener("click", () => {
  document.querySelector("#solucao").scrollIntoView({ behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

showTime();
setInterval(showTime, 1000);