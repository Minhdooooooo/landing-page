const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in-view");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.2,
    rootMargin: "0px 0px -30px 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const tiltCard = document.querySelector("[data-tilt]");
if (tiltCard) {
  const maxTilt = 10;

  tiltCard.addEventListener("pointermove", (event) => {
    const rect = tiltCard.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width - 0.5;
    const relativeY = (event.clientY - rect.top) / rect.height - 0.5;

    tiltCard.style.transform = `
      perspective(1000px)
      rotateX(${(-relativeY * maxTilt).toFixed(2)}deg)
      rotateY(${(relativeX * maxTilt).toFixed(2)}deg)
      scale(1.02)
    `;
  });

  tiltCard.addEventListener("pointerleave", () => {
    tiltCard.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
  });
}

const ctaBtn = document.getElementById("ctaBtn");
if (ctaBtn) {
  ctaBtn.addEventListener("click", () => {
    alert("Cảm ơn bạn đã quan tâm. Chúng tôi sẽ gửi tư vấn trong hôm nay.");
  });
}

const year = document.getElementById("year");
if (year) {
  year.textContent = String(new Date().getFullYear());
}
