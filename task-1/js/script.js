const image = document.querySelectorAll(".image");

console.log(image);

let index = 0;

document.addEventListener("keydown", (event) => {
  if (event.code === "ArrowRight" && index < image.length - 1) {
    index += 1;
    image[index].classList.add("full-image");
  }

  if (event.code === "ArrowLeft" && index > 0) {
    index -= 1;
    image[index].classList.add("full-image");
  }

  image.forEach((img, i) => {
    if (i !== index) {
      img.classList.remove("full-image");
    }
  });
});
