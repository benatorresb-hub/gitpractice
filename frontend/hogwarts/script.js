
const nameInput = document.querySelector("#nameInput");

const generateButton = document.querySelector("#generateButton");

const result = document.querySelector("#result");

const houses = [
    "Gryffindor",
    "Hufflepuff",
    "Ravenclaw",
    "Slytherin"
];

const randomHouse = houses[Math.floor(Math.random() * houses.length)];


generateButton.addEventListener("click", function () {

    
const nameInput = document.querySelector("#nameInput");
const generateButton = document.querySelector("#generateButton");
const tryAgainButton = document.querySelector("#tryAgainButton");
const result = document.querySelector("#result");

const houses = [
    "Gryffindor",
    "Hufflepuff",
    "Ravenclaw",
    "Slytherin"
];

let previousHouse = "";

function chooseHouse() {

    const name = nameInput.value;

    if (name === "") {
        result.textContent = "Enter your name first to get sorted!";
        return;
    }

    let randomHouse;

    do {
        randomHouse = houses[Math.floor(Math.random() * houses.length)];
    } while (randomHouse === previousHouse);

    previousHouse = randomHouse;



const hogwartsImage = document.querySelector(".hogwarts-image");

// Remove the previous house glow
hogwartsImage.classList.remove(
    "gryffindor",
    "slytherin",
    "ravenclaw",
    "hufflepuff"
);

// Add the glow for the selected house
hogwartsImage.classList.add(randomHouse.toLowerCase());



    result.textContent = name + " belongs in " + randomHouse + "!";
}

generateButton.addEventListener("click", function () {
    chooseHouse();
});

tryAgainButton.addEventListener("click", function () {
    chooseHouse();
});


});
