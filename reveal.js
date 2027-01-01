// Moves the border between the photograph and the message hidden in it.
const reveal = document.getElementById("reveal"), position = document.getElementById("position");
if (matchMedia("(max-width: 800px)").matches) position.value = 58;
const update = () => reveal.style.setProperty("--at", `${position.value}%`);
position.addEventListener("input", update);
update();
