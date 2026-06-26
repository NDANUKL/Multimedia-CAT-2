const video = document.querySelector("#wildlife-video");
const toggleButton = document.querySelector("#video-toggle");

toggleButton.addEventListener("click", () => {
  if (video.classList.contains("is-hidden")) {
    video.classList.remove("is-hidden");
    video.play();
    toggleButton.textContent = "Hide Video";
    toggleButton.setAttribute("aria-pressed", "false");
    return;
  }

  if (video.paused) {
    video.play();
    toggleButton.textContent = "Hide Video";
    toggleButton.setAttribute("aria-pressed", "false");
    return;
  }

  video.pause();
  video.classList.add("is-hidden");
  toggleButton.textContent = "Play Video";
  toggleButton.setAttribute("aria-pressed", "true");
});
