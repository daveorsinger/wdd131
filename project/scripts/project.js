const currentyear = document.querySelector("#currentyear");
const lastModified = document.querySelector("#lastModified");

currentyear.textContent = `${new Date().getFullYear()}`;
lastModified.textContent = `Last Modification: ${document.lastModified}`;

const equipment = [
    {
        name: "Televisions",
        image: "images/tv.webp",
        description: "Televisions are a great option for rooms with ambient light and provide excellent picture quality."
    },
    {
        name: "Projectors",
        image: "images/projector.webp",
        description: "Projectors are a great option for rooms with controlled lighting and for those who want very large screens while remaining budget conscious."
    },
    {
        name: "Speakers",
        image: "images/speakers.webp",
        description: "Speakers bring rooms to life with sound. Choosing the right speakers can be as important as, or even more important than, the video."
    },
    {
        name: "AV Receivers",
        image: "images/receiver.webp",
        description: "AV receivers process audio and video signals, power your speakers, and allow you to connect multiple entertainment devices."
    }
];

const equipmentList = document.querySelector("#equipment-list");

function displayEquipment(items) {
    items.forEach(item => {
        const card = document.createElement("article");

        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <img src="${item.image}" alt="${item.name}" loading="lazy">
        `;

        equipmentList.appendChild(card);
    });
}

if (equipmentList) {
    displayEquipment(equipment);
}

const menu = document.querySelector("#menu");
const navigation = document.querySelector("nav");

function toggleMenu() {
    navigation.classList.toggle("open");
    menu.classList.toggle("open");
}

menu.addEventListener("click", toggleMenu);

const plannerForm = document.querySelector("#planner-form");
const results = document.querySelector("#results");

function createPlan(event) {
    event.preventDefault();

    const room = document.querySelector("#room").value;
    const budget = document.querySelector("#budget").value;
    const display = document.querySelector('input[name="display"]:checked').value;
    const speakers = document.querySelector("#speakers").value;

    localStorage.setItem("room", room);
    localStorage.setItem("budget", budget);
    localStorage.setItem("display", display);
    localStorage.setItem("speakers", speakers);

    results.innerHTML = `
        <h3>Your Home Theater Plan</h3>
        <p>Room Size: ${room}</p>
        <p>Budget Category: ${budget}</p>
        <p>Display Type: ${display}</p>
        <p>Speaker Configuration: ${speakers}</p>
        <p>Your system preferences have been saved.</p>
    `;
}

if (plannerForm) {
    plannerForm.addEventListener("submit", createPlan);
}