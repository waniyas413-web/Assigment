let box = document.getElementById("colorBox");
let btn = document.getElementById("changeBtn");

function randomColor(){
    return "#" + Math.floor(Math.random()*16777215).toString(16);
}

btn.addEventListener("click", () => {
    let newColor = randomColor();
    box.style.background = newColor;
    box.style.boxShadow = `0 0 20px ${newColor}`;
});


