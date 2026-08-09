const starsContainer = document.getElementById("stars");
const sun = document.getElementById("sun");
const popup = document.getElementById("popup");
const mercury = document.getElementById("mercury");
const venus = document.getElementById("venus");
const earth = document.getElementById("earth");
const mars = document.getElementById("mars");
const jupiter = document.getElementById("jupiter");
const saturn = document.getElementById("saturn");
const uranus = document.getElementById("uranus");
const neptune = document.getElementById("neptune");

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
const earthInfo = {
    name: "Earth",
    type: "Terrestrial Planet",
    diameter: "12,742 km",
    temperature: "15°C (average)",
    distance: "149.6 million km from the Sun",
    age: "4.54 billion years",
    fact: "Earth is the only known planet to support life and about 71% of its surface is covered by water."
};

const marsInfo = {
    name: "Mars",
    type: "Terrestrial Planet",
    diameter: "6,779 km",
    temperature: "-63°C (average)",
    distance: "227.9 million km from the Sun",
    age: "4.6 billion years",
    fact: "Mars is known as the Red Planet because iron minerals in its soil give it a reddish appearance."
};

const jupiterInfo = {
    name: "Jupiter",
    type: "Gas Giant",
    diameter: "139,820 km",
    temperature: "-110°C (cloud tops)",
    distance: "778.5 million km from the Sun",
    age: "4.6 billion years",
    fact: "Jupiter is the largest planet in our Solar System and is famous for its Great Red Spot."
};
const saturnInfo = {
    name: "Saturn",
    type: "Gas Giant",
    diameter: "116,460 km",
    temperature: "-140°C (average)",
    distance: "1.43 billion km from the Sun",
    age: "4.5 billion years",
    fact: "Saturn is famous for its spectacular ring system."
};
const uranusInfo = {
    name: "Uranus",
    type: "Ice Giant",
    diameter: "50,724 km",
    temperature: "-195°C (average)",
    distance: "2.87 billion km from the Sun",
    age: "4.5 billion years",
    fact: "Uranus rotates on its side with an axial tilt of about 98 degrees."
};
const neptuneInfo = {
    name: "Neptune",
    type: "Ice Giant",
    diameter: "49,244 km",
    temperature: "-200°C (average)",
    distance: "4.50 billion km from the Sun",
    age: "4.5 billion years",
    fact: "Neptune is the farthest planet from the Sun in our Solar System."
};

const planets = {

    sun: sunInfo,
    mercury: mercuryInfo,
    venus: venusInfo,
    earth: earthInfo,
    mars: marsInfo,
    jupiter: jupiterInfo,
    saturn: saturnInfo,
    uranus: uranusInfo,
    neptune: neptuneInfo
}

function showPlanetInfo(planet){

    popup.innerHTML = `
        <h2>${planet.name}</h2>

        <p><strong>Type:</strong> ${planet.type}</p>

        <p><strong>Diameter:</strong> ${planet.diameter}</p>

        <p><strong>Surface Temperature:</strong> ${planet.temperature}</p>

        <p><strong>Distance from Sun:</strong> ${planet.distance}</p>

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
earth.addEventListener("click", function () {

    showPlanetInfo(earthInfo);

});


mars.addEventListener("click", function () {

    showPlanetInfo(marsInfo);

});


jupiter.addEventListener("click", function () {

    showPlanetInfo(jupiterInfo);

});
saturn.addEventListener("click", function () {

    showPlanetInfo(saturnInfo);

});

uranus.addEventListener("click", function () {

    showPlanetInfo(uranusInfo);

});

neptune.addEventListener("click", function () {

    showPlanetInfo(neptuneInfo);

});