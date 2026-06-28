const thumb1 = document.querySelector("#thumb-1");
const thumb2 = document.querySelector("#thumb-2");
const thumb3 = document.querySelector("#thumb-3");

const dialog = document.querySelector("dialog");
const button = document.querySelector("button");
const img = dialog.querySelector("img");

const arrayOfImg = [thumb1, thumb2, thumb3];

button.addEventListener("click", () =>
dialog.close())

thumb1.addEventListener("click", () => {
img.style.width = "500px"  
img.src="https://cdn.freecodecamp.org/curriculum/labs/stonehenge.jpg";
img.alt = "full sized stonendge";
dialog.showModal()


})

thumb2.addEventListener("click", () => {
img.style.width = "500px"
img.src="https://cdn.freecodecamp.org/curriculum/labs/storm.jpg";
img.alt = "Storm art";
dialog.showModal()

})

thumb3.addEventListener("click", () => {
img.style.width = "500px"  
img.src="https://cdn.freecodecamp.org/curriculum/labs/trees.jpg";
img.alt = "Trees with sheeps";
dialog.showModal()

})