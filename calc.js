const n7 = document.getElementById("7");
const screen = document.getElementById("screen");
let display = "";

const n8 = document.getElementById("8");


n7.onclick = () => {
    display = display + "7";
    screen.textContent = display;
    console.log("dupa");
};

n8.onclick = () => {
    display = display + "8";
    screen.textContent = display;
    console.log("dupa");
};
