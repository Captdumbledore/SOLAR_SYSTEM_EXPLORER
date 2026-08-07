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

sun.addEventListener("click",function (){

   popup.innerHTML = `
    <h2>${sunInfo.name}</h2>

    <p><strong>Type:</strong> ${sunInfo.type}</p>

    <p><strong>Diameter:</strong> ${sunInfo.diameter}</p>

    <p><strong>Surface Temperature:</strong> ${sunInfo.temperature}</p>

    <p><strong>Distance from Earth:</strong> ${sunInfo.distance}</p>

    <p><strong>Age:</strong> ${sunInfo.age}</p>

    <p><strong>Interesting Fact:</strong> ${sunInfo.fact}</p>

    <button id="closePopup">Close</button>
`;

popup.style.display = "block";

document.getElementById("closePopup").addEventListener("click", function() {
    popup.style.display = "none";
});

});