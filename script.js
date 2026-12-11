document.addEventListener("DOMContentLoaded", function () {
  // 1. Select the box and button elements from the DOM
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  // 2. Function to generate a random hexadecimal color (e.g., #A3F19C)
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      const randomIndex = Math.floor(Math.random() * 16);
      color += letters[randomIndex];
    }
    return color;
  }

  // 3. Listen for button clicks and update the box's background color
  changeColorBtn.addEventListener("click", function () {
    const newColor = getRandomColor();
    colorBox.style.backgroundColor = newColor;
  });
});