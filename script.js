const starsContainer = document.getElementById("stars");
const sun = document.getElementById("sun");
const popup = document.getElementById("popup");
const mercury = document.getElementById("mercury");
const venus = document.getElementById("venus");


for(let i = 0;i < 100;i++){
    const star = document.createElement("div");

    star.classList.add("star");

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    starsContainer.appendChild(star);
}

const sunInfo = {
    name: "Sun",
    type: "Star",
    diameter: "1.39 million km",
    temperature: "5,500°C (Surface)",
    distance: "149.6 million km from Earth",
    age: "4.6 billion years",
    fact: "The Sun contains about 99.8% of the total mass of our Solar System."
};
const mercuryInfo = {
    name: "Mercury",
    type: "Terrestrial Planet",
    diameter: "4,879 km",
    temperature: "167°C (average)",
    distance: "57.9 million km from the Sun",
    age: "4.5 billion years",
    fact: "Mercury is the smallest planet and the closest planet to the Sun."
};
const venusInfo = {
    name: "Venus",
    type: "Terrestrial Planet",
    diameter: "12,104 km",
    temperature: "464°C (average)",
    distance: "108.2 million km from the Sun",
    age: "4.5 billion years",
    fact: "Venus is the hottest planet in the Solar System."
};

const planets = {

    sun: sunInfo,
    mercury: mercuryInfo,
    venus: venusInfo
}

function showPlanetInfo(planet){

    popup.innerHTML = `
        <h2>${planet.name}</h2>

        <p><strong>Type:</strong> ${planet.type}</p>

        <p><strong>Diameter:</strong> ${planet.diameter}</p>

        <p><strong>Surface Temperature:</strong> ${planet.temperature}</p>

        <p><strong>Distance from Earth:</strong> ${planet.distance}</p>

        <p><strong>Age:</strong> ${planet.age}</p>

        <p><strong>Interesting Fact:</strong> ${planet.fact}</p>

        <button id="closePopup">Close</button>
    `;

    popup.style.display = "block";

    document.getElementById("closePopup").addEventListener("click", function(){

        popup.style.display = "none";

    });

}

sun.addEventListener("click",function (){

    showPlanetInfo(sunInfo);
   
});

mercury.addEventListener("click",function (){

    showPlanetInfo(mercuryInfo);
   
});
venus.addEventListener("click",function (){

    showPlanetInfo(venusInfo);
   
});