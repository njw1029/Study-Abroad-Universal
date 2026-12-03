const artDesignButton = document.querySelector("#art-design-button");
const spanishButton = document.querySelector("#spanish-button");
const technologyButton = document.querySelector("#technology-button");
const exchangeButton = document.querySelector("#exchange-button");
const independentButton = document.querySelector("#independent-button");

const majorsCell = document.querySelector("#program-majors");
const locationCell = document.querySelector("#program-location");
const durationCell = document.querySelector("#program-duration");
const descriptionCell = document.querySelector("#program-description");
const costCell = document.querySelector("#program-cost");

let selectedButton = artDesignButton;

function highlightButton(button) {
    const selectedBackground = "#ffc259";

    selectedButton.style.backgroundColor = "navy";
    selectedButton.parentElement.style.backgroundColor = "navy";
    selectedButton.style.color = "white";

    button.style.backgroundColor = selectedBackground;
    button.parentElement.style.backgroundColor = selectedBackground;
    button.style.color = "navy";

    selectedButton = button;
}

function showArtAndDesign() {
    majorsCell.textContent = "Architecture, Art, Design, Business, and Engineering";
    locationCell.textContent = "Florence, Italy";
    durationCell.textContent = "1 Semester";
    descriptionCell.textContent = "Work on studio projects and explore Florence's museums and historic buildings to see how the city's art and architecture can inform your own work.";
    costCell.textContent = "$12,000-$18,000";

    highlightButton(artDesignButton);
}

function showSpanish() {
    majorsCell.textContent = "Spanish, Communications, Business, Psychology, and Engineering";
    locationCell.textContent = "Barcelona, Spain";
    durationCell.textContent = "Summer Session (6 Weeks)";
    descriptionCell.textContent = "Build conversational Spanish through language classes and practice it outside the classroom while exploring Barcelona's neighborhoods and cultural sites.";
    costCell.textContent = "$4,500-$7,500";

    highlightButton(spanishButton);
}

function showTechnology() {
    majorsCell.textContent = "Computer Science, Engineering, Economics, and International Relations";
    locationCell.textContent = "Tokyo, Japan";
    durationCell.textContent = "1 Semester";
    descriptionCell.textContent = "Explore robotics, computing, and digital product design through coursework and projects. See how technology influences transportation, business, and daily life in Tokyo.";
    costCell.textContent = "$13,000-$19,000";

    highlightButton(technologyButton);
}

function showExchange() {
    majorsCell.textContent = "Varies by host university";
    locationCell.textContent = "Multiple locations";
    durationCell.textContent = "1 Academic Year";
    descriptionCell.textContent = "Spend two semesters at a partner university, take classes alongside local students, and work with your academic adviser to choose courses that count toward your degree.";
    costCell.textContent = "$20,000-$32,000";

    highlightButton(exchangeButton);
}

function showIndependentStudy() {
    majorsCell.textContent = "Open to all majors, with faculty approval";
    locationCell.textContent = "Varies by project";
    durationCell.textContent = "1 Semester";
    descriptionCell.textContent = "Work with a faculty adviser to plan a project tied to your major. You might conduct field research, build a design portfolio, or complete a creative project inspired by your destination.";
    costCell.textContent = "$8,000-$16,000";

    highlightButton(independentButton);
}

artDesignButton.addEventListener("click", showArtAndDesign);
spanishButton.addEventListener("click", showSpanish);
technologyButton.addEventListener("click", showTechnology);
exchangeButton.addEventListener("click", showExchange);
independentButton.addEventListener("click", showIndependentStudy);

showArtAndDesign();