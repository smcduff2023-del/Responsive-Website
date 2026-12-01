const wheels = gsap.to(".wheel", {
  rotation: 360,
  duration: 2.4,
  repeat: -1,
  ease: "none",
  paused: true
});

const road = gsap.to(".road-stripes", {
  xPercent: -18,
  duration: 3.6,
  repeat: -1,
  ease: "none",
  paused: true
});

let carIsMoving = false;
const status = document.querySelector("#status");

function setCarSpeed(speed) {
  [wheels, road].forEach((animation) => {
    gsap.killTweensOf(animation, "timeScale");
    animation.play();

    gsap.to(animation, {
      timeScale: speed,
      duration: 0.8,
      ease: "power2.out",
      onComplete: () => {
        if (speed === 0) {
          animation.pause();
        }
      }
    });
  });
}

document.querySelector("#go-button").addEventListener("click", () => {
  carIsMoving = true;
  setCarSpeed(1);
  status.textContent = "Car moving";
});

document.querySelector("#slow-button").addEventListener("click", () => {
  if (!carIsMoving) {
    status.textContent = "Car stopped — press green to go";
    return;
  }

  setCarSpeed(0.25);
  status.textContent = "Car slowing down";
});

document.querySelector("#stop-button").addEventListener("click", () => {
  carIsMoving = false;
  setCarSpeed(0);
  status.textContent = "Car stopping";
});

gsap.to(".cloud--one", {
  x: 35,
  duration: 32,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

gsap.to(".cloud--two", {
  x: -40,
  duration: 42,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});
