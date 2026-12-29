const exploreDetail = document.querySelector(".explore-detail");
for (const card of document.querySelectorAll(".explore-card")) {
  function showDetail() {
    exploreDetail.querySelector("strong").textContent = card.dataset.title;
    exploreDetail.querySelector("p").textContent = card.dataset.description;
    exploreDetail.querySelector("small").textContent = card.dataset.topics;
  }
  card.addEventListener("pointerenter", showDetail);
  card.addEventListener("focus", showDetail);
}


const progress = document.querySelector(".scroll-progress");
function updateProgress() {
  const page = document.documentElement;
  const distance = page.scrollHeight - page.clientHeight;
  const fraction = distance > 0 ? Math.min(1, Math.max(0, page.scrollTop / distance)) : 0;
  progress.style.transform = `scaleX(${fraction})`;
}

progress.hidden = false;
updateProgress();
window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);

const hero = document.querySelector(".hero");
const about = document.querySelector("#about");
const explore = document.querySelector("#explore");
const content = document.querySelector(".home-content");
const header = document.querySelector(".header");
function updateHeaderTheme() {
  const boundary = content.getBoundingClientRect().top;
  const height = header.offsetHeight || 1;
  const light = Math.max(0, Math.min(1, 1 - boundary / height));
  header.style.setProperty("--glass-light", `${light * 100}%`);
  header.classList.toggle("is-light", light >= 0.52);
}

updateHeaderTheme();
window.addEventListener("scroll", updateHeaderTheme, { passive: true });
window.addEventListener("resize", updateHeaderTheme);
window.addEventListener("pageshow", updateHeaderTheme);

const interestControls = [...about.querySelectorAll("[data-interest]")];
const interestLines = [...about.querySelectorAll("[data-interest-line]")];
const interestDetail = about.querySelector("#interest-detail");
const interestDescriptions = [
  "探索大模型、机器学习与智能系统。",
  "学习编程，理解软件与计算系统。",
  "尝试用技术解决现实中的工程问题。",
  "记录日常、灵感和值得记住的时刻。",
  "理解技术背后的数学原理。",
];

for (const control of interestControls) {
  control.addEventListener("click", () => {
    const interest = control.dataset.interest;
    if (control.getAttribute("aria-pressed") === "true") return;
    for (const option of interestControls) {
      option.setAttribute("aria-pressed", String(option.dataset.interest === interest));
    }
    for (const line of interestLines) {
      line.classList.toggle("is-active", line.dataset.interestLine === interest);
    }
    interestDetail.querySelector("strong").textContent = control.textContent.trim();
    interestDetail.querySelector("p").textContent = interestDescriptions[Number(interest)];
  });
  if (control instanceof SVGElement) {
    control.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat) control.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
  }
}
