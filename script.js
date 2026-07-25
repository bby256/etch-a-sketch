let container = document.getElementById("container");
let button = document.getElementById("click");

function newGrid(gridSize) {
    gridSize = gridSize <= 0 ? 1 : gridSize
    gridSize = gridSize > 100 ? 100 : gridSize
    document.querySelectorAll(".subbox").forEach(el => el.remove());
    for(let i = 0; i < gridSize; i++) {
        let subbox = document.createElement("div");
        subbox.classList.add("subbox");
        for(let j = 0; j < gridSize; j++) {
            let box = document.createElement("div");
            box.classList.add("box");
            box.addEventListener("mouseenter", () => {
                box.style.backgroundColor = "black";
            });
            subbox.appendChild(box);
        }
        container.appendChild(subbox);
    }
}

button.addEventListener("click", () => newGrid(prompt("Type a grid size (max 100)", 16)));

newGrid(16);