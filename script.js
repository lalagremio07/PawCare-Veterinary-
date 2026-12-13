
/* =================================
   PAWCARE JAVASCRIPT
================================= */

// PET INFORMATION
const pets = {
    Biscuit: {
        id: "P-0102",
        image: "istockphoto-2190284869-612x612.jpg",
        description: "Dog · Labrador · 2 Yrs. Old",
        gender: "Male",
        weight: "18 kg"
    },

    Luna: {
        id: "P-0103",
        image: "b62f7464bc37d0e59e8b1daf9465017c.webp",
        description: "Cat · 1 Yr. Old",
        gender: "Female",
        weight: "4 kg"
    },

    Tiger: {
        id: "P-0104",
        image: "da2bbaaeb5f02ad4aed5cd712728a09d.webp",
        description: "Dog · 3 Yrs. Old",
        gender: "Male",
        weight: "15 kg"
    },

    Pumpkin: {
        id: "P-0105",
        image: "a-white-rabbit-sitting-on-a-pink-background-free-photo.webp",
        description: "Rabbit · 1 Yr. Old",
        gender: "Female",
        weight: "2 kg"
    }
};


// SCREEN NAVIGATION
function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.hidden = true;
    });

    document.getElementById(screenId).hidden = false;

    window.scrollTo(0, 0);
}


// LOGIN FUNCTION
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email.trim() !== "" && password.trim() !== "") {
        showScreen("recordsScreen");
    }

});


// OPEN PET DETAILS
let selectedPet = "Biscuit";

function openPet(petName) {

    selectedPet = petName;

    const pet = pets[petName];

    document.getElementById("detailName").textContent = petName;

    document.getElementById("detailImage").src = pet.image;

    document.getElementById("detailDescription").textContent =
        pet.description;

    document.getElementById("detailGender").textContent =
        pet.gender;

    document.getElementById("detailWeight").textContent =
        pet.weight;

    // Reset form when opening another pet
    document.getElementById("recordForm").reset();

    showScreen("detailsScreen");
}


// SEARCH PET FUNCTION
document.getElementById("searchPet").addEventListener("input", function() {

    const searchValue = this.value.toLowerCase();

    const cards = document.querySelectorAll(".pet-card");

    cards.forEach(card => {

        const petName = card.dataset.name.toLowerCase();

        const matchesSearch = petName.includes(searchValue);

        const matchesTab = currentFilter === "all" ||
            card.dataset.type === "assigned";

        card.style.display =
            matchesSearch && matchesTab ? "flex" : "none";

    });

    checkResults();

});


// ASSIGNED AND ALL RECORDS
let currentFilter = "assigned";

function filterPets(type) {

    currentFilter = type;

    document.getElementById("assignedTab").classList.toggle(
        "active", type === "assigned"
    );

    document.getElementById("allTab").classList.toggle(
        "active", type === "all"
    );

    const searchValue = document.getElementById("searchPet").value.toLowerCase();

    document.querySelectorAll(".pet-card").forEach(card => {

        const matchesSearch =
            card.dataset.name.toLowerCase().includes(searchValue);

        const matchesTab =
            type === "all" || card.dataset.type === "assigned";

        card.style.display =
            matchesSearch && matchesTab ? "flex" : "none";

    });

    checkResults();

}


// CHECK SEARCH RESULTS
function checkResults() {

    const visibleCards = [...document.querySelectorAll(".pet-card")]
        .filter(card => card.style.display !== "none");

    document.getElementById("noResults").hidden =
        visibleCards.length > 0;

}


// SAVE PET HEALTH RECORD
document.getElementById("recordForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const record = {
        pet: selectedPet,
        diagnosis: document.getElementById("diagnosis").value,
        treatment: document.getElementById("treatment").value,
        prescription: document.getElementById("prescription").value,
        date: document.getElementById("recordDate").value
    };

    // Save record in browser storage
    let savedRecords = JSON.parse(localStorage.getItem("pawcareRecords")) || [];

    savedRecords.push(record);

    localStorage.setItem("pawcareRecords", JSON.stringify(savedRecords));

    // Display success screen
    showScreen("successScreen");

});
