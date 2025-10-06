const showBtn = document.getElementById('showBtn');
const message = document.getElementById('message');
const music = document.getElementById('music');

showBtn.addEventListener('click', () => {
  message.classList.add('show');
  music.currentTime = 0;
  music.volume = 0.5;
  music.play().catch((error) => {
    console.log("Autoplay blocked, user interaction required:", error);
  });

  showBtn.disabled = true;
  showBtn.style.cursor = "not-allowed";
  showBtn.textContent = "Message Revealed 💙";
});


