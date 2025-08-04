
function updateDisplay() {
  const flag = localStorage.getItem("flag") || "GREEN";
  const flagBox = document.getElementById("flagBox");
  flagBox.textContent = flag;
  flagBox.style.background = flag.toLowerCase();

  const drivers = JSON.parse(localStorage.getItem("drivers") || "[]");
  const leaderList = document.getElementById("leaderList");
  leaderList.innerHTML = "";
  drivers.forEach((driver, i) => {
    const li = document.createElement("li");
    li.textContent = `P${i + 1}: ${driver}`;
    leaderList.appendChild(li);
  });
}

setInterval(updateDisplay, 2000);
updateDisplay();
