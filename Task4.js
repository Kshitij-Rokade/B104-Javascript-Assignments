// Predefined array used for the search assignment.
const items = ["Audi", "BMW", "Mercedes", "Toyota", "Honda", "Hyundai"];

const form = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultBox = document.getElementById("result-box");
const resultMessage = document.getElementById("result-message");
const arrayList = document.getElementById("array-list");
const arrayCount = document.getElementById("array-count");
const resetButton = document.getElementById("reset-button");

// Display all values from the predefined array.
function displayArray(matchedItem = null) {
    arrayList.replaceChildren();

    items.forEach((item) => {
        const element = document.createElement("span");
        element.className = "array-item";
        element.textContent = item;

        if (matchedItem !== null && item.toLowerCase() === matchedItem.toLowerCase()) {
            element.classList.add("match");
        }

        arrayList.appendChild(element);
    });

    arrayCount.textContent = `${items.length} items`;
}

// Search for an exact value, ignoring letter case and extra spaces.
function searchArray(value) {
    const query = value.trim();

    if (query === "") {
        resultBox.className = "result-box error";
        resultMessage.textContent = "Please enter a value to search.";
        displayArray();
        return;
    }

    const foundItem = items.find(
        (item) => item.toLowerCase() === query.toLowerCase()
    );

    if (foundItem !== undefined) {
        resultBox.className = "result-box success";
        resultMessage.textContent = `Found: ${foundItem}`;
        displayArray(foundItem);
    } else {
        resultBox.className = "result-box error";
        resultMessage.textContent = "No matches found.";
        displayArray();
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    searchArray(searchInput.value);
});

resetButton.addEventListener("click", () => {
    searchInput.value = "";
    resultBox.className = "result-box";
    resultMessage.textContent = "Enter a value above and select Search.";
    displayArray();
    searchInput.focus();
});

// Initial page setup.
displayArray();
