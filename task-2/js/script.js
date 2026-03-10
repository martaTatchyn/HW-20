const boxes = document.getElementById("boxes");

const createBoxes = function (amount) {
  console.log(amount);

  for (let i = 0; i < amount; i++) {
    const box = document.createElement("div");

    const r = Math.round(Math.random() * 255);
    const g = Math.round(Math.random() * 255);
    const b = Math.round(Math.random() * 255);

    box.classList.add("box");

    const boxNum = document.querySelectorAll(".box").length;
    const size = 30 + boxNum * 10;

    box.style.backgroundColor = `rgb(${r}, ${g},${b})`;
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;

    boxes.append(box);
  }
};

const destroyBoxes = function () {
  boxes.innerHTML = "";
};

const createBtn = document.querySelector("[data-action='render']");
const removeBtn = document.querySelector("[data-action='destroy']");
const number = document.querySelector("[type='number']");

createBtn.addEventListener("click", () => {
  createBoxes(number.value);
});

removeBtn.addEventListener("click", () => {
  destroyBoxes();
});
