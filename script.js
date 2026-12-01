const wheels = gsap.to(".wheel", {
  rotation: 360,
  duration: 2,
  repeat: -1,
  ease: "none",
  paused: true
});

const road = gsap.to(".road-line", {
  x: -160,
  duration: 2,
  repeat: -1,
  ease: "none",
  paused: true
});

const clouds = gsap.to(".cloud", {
  x: 30,
  duration: 20,
  repeat: -1,
  yoyo: true,
  paused: true
});

document.getElementById("sun").addEventListener("click", function () {
  this.classList.toggle("shining");
});

document.getElementById("green").addEventListener("click", function () {
  wheels.timeScale(1).play();
  road.timeScale(1).play();
  clouds.timeScale(1).play();
  document.getElementById("status").textContent = "Car moving";
});

document.getElementById("yellow").addEventListener("click", function () {
  wheels.timeScale(0.25).play();
  road.timeScale(0.25).play();
  clouds.timeScale(0.25).play();
  document.getElementById("status").textContent = "Car moving slowly";
});

document.getElementById("red").addEventListener("click", function () {
  wheels.pause();
  road.pause();
  clouds.pause();
  document.getElementById("status").textContent = "Car stopped";
});
