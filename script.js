const starsContainer = document.getElementById("stars");
const sun = document.getElementById("sun");
const popup = document.getElementById("popup");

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

const planets = {

    sun: sunInfo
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