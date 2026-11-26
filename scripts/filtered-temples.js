const menuButton = document.querySelector('#menu');
const navigation = document.querySelector('#primary-navigation');

menuButton.addEventListener('click', function() {
    navigation.classList.toggle('open');

    if (navigation.classList.contains('open')) {
        menuButton.textContent = 'X';
    } else {
        menuButton.textContent = '☰';
    }
});

const currentYear = document.querySelector('#currentyear');
const lastModified = document.querySelector('#lastModified');

currentYear.textContent = new Date().getFullYear();
lastModified.textContent = `Last Modified: ${document.lastModified}`;

const temples = [
    {
        templeName: "Aba Nigeria",
        location: "Aba, Nigeria",
        dedicated: "2005, August, 7",
        area: 11500,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
    },
    {
        templeName: "Manti Utah",
        location: "Manti, Utah, United States",
        dedicated: "1888, May, 21",
        area: 74792,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
    },
    {
        templeName: "Payson Utah",
        location: "Payson, Utah, United States",
        dedicated: "2015, June, 7",
        area: 96630,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
    },
    {
        templeName: "Yigo Guam",
        location: "Yigo, Guam",
        dedicated: "2020, May, 2",
        area: 6861,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
    },
    {
        templeName: "Washington D.C.",
        location: "Kensington, Maryland, United States",
        dedicated: "1974, November, 19",
        area: 156558,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
    },
    {
        templeName: "Lima Perú",
        location: "Lima, Perú",
        dedicated: "1986, January, 10",
        area: 9600,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
    },
    {
        templeName: "Mexico City Mexico",
        location: "Mexico City, Mexico",
        dedicated: "1983, December, 2",
        area: 116642,
        imageUrl:
            "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
    },
    {
        templeName: "Salt Lake",
        location: "Salt Lake City, Utah, United States",
        dedicated: "1893, April, 6",
        area: 382207,
        imageUrl: "https://daveorsinger.github.io/wdd131/images/salt-lake-temple.jpg"
    },
    {
        templeName: "Jordan River Utah",
        location: "South Jordan, Utah, United States",
        dedicated: "1981, November, 16",
        area: 148236,
        imageUrl: "https://daveorsinger.github.io/wdd131/images/jordan-river-temple.jpg"
    },
    {
        templeName: "St. George Utah",
        location: "St. George, Utah, United States",
        dedicated: "1877, April, 6",
        area: 143969,
        imageUrl: "https://daveorsinger.github.io/wdd131/images/st-george-temple.jpg"
    }
    ];

function createTempleCards(templeList) {
    const gallery = document.querySelector(".gallery");
    gallery.innerHTML = "";

    templeList.forEach(function(temple) {
        const card = document.createElement("section");
        const name = document.createElement("h2");
        const location = document.createElement("p");
        const dedicated = document.createElement("p");
        const area = document.createElement("p");
        const image = document.createElement("img");

        name.textContent = temple.templeName;
        location.textContent = `Location: ${temple.location}`;
        dedicated.textContent = `Dedicated: ${temple.dedicated}`;
        area.textContent = `Size: ${temple.area} sq ft`;

        image.setAttribute("src", temple.imageUrl);
        image.setAttribute("alt", temple.templeName);
        image.setAttribute("loading", "lazy");

        card.appendChild(name);
        card.appendChild(location);
        card.appendChild(dedicated);
        card.appendChild(area);
        card.appendChild(image);

        gallery.appendChild(card);
    });
}

createTempleCards(temples);

const homeLink = document.querySelector("nav a:nth-child(1)");
const oldLink = document.querySelector("nav a:nth-child(2)");
const newLink = document.querySelector("nav a:nth-child(3)");
const largeLink = document.querySelector("nav a:nth-child(4)");
const smallLink = document.querySelector("nav a:nth-child(5)");

homeLink.addEventListener("click", function(event) {
    event.preventDefault();
    createTempleCards(temples);
    document.querySelector("h1").textContent = "Home";
});

oldLink.addEventListener("click", function(event) {
    event.preventDefault();
    createTempleCards(temples.filter(temple => parseInt(temple.dedicated) < 1900));
    document.querySelector("h1").textContent = "Old";
});

newLink.addEventListener("click", function(event) {
    event.preventDefault();
    createTempleCards(temples.filter(temple => parseInt(temple.dedicated) > 2000));
    document.querySelector("h1").textContent = "New";
});

largeLink.addEventListener("click", function(event) {
    event.preventDefault();
    createTempleCards(temples.filter(temple => temple.area > 90000));
    document.querySelector("h1").textContent = "Large";
});

smallLink.addEventListener("click", function(event) {
    event.preventDefault();
    createTempleCards(temples.filter(temple => temple.area < 10000));
    document.querySelector("h1").textContent = "Small";
}); 