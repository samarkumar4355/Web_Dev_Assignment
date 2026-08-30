function moveNeedle(angle) {
  const needle = document.getElementById("needle");
  needle.style.transform = `translateX(-50%) rotate(${angle}deg)`;
}