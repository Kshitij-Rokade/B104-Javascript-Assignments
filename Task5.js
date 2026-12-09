// 5. Sort Names Alphabetically
"use strict";

const initialNames = ["Gaurav", "Kajal", "Maithili", "Anushka", "Vishwas"];
let names = [...initialNames];
let isSorted = false;

const nameForm = document.getElementById("nameForm");
const nameInput = document.getElementById("nameInput");
const nameList = document.getElementById("nameList");
const nameCount = document.getElementById("nameCount");
const message = document.getElementById("message");
const listStatus = document.getElementById("listStatus");
const emptyState = document.getElementById("emptyState");

function showMessage(text, type = "") {
    message.textContent = text;
    message.className = `message ${type}`.trim();
}

function renderNames() {
    nameList.replaceChildren();

    names.forEach((name, index) => {
        const item = document.createElement("li");
        item.className = "name-item";

        const label = document.createElement("span");
        label.className = "name-text";
        label.textContent = name;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", `Delete ${name}`);
        deleteButton.addEventListener("click", () => deleteName(index));

        item.append(label, deleteButton);
        nameList.appendChild(item);
    });

    nameCount.textContent = `${names.length} ${names.length === 1 ? "name" : "names"}`;
    emptyState.hidden = names.length !== 0;
}

function addName(event) {
    event.preventDefault();

    const newName = nameInput.value.trim();

    if (!newName) {
        showMessage("Please enter a name before adding it.", "error");
        nameInput.focus();
        return;
    }

    if (names.some(name => name.toLocaleLowerCase() === newName.toLocaleLowerCase())) {
        showMessage("That name is already in the list.", "error");
        nameInput.focus();
        return;
    }

    names.push(newName);
    isSorted = false;
    listStatus.textContent = "Original order";
    renderNames();
    showMessage(`"${newName}" has been added.`, "success");

    nameInput.value = "";
    nameInput.focus();
}

function sortNames() {
    if (names.length < 2) {
        showMessage("Add at least two names to sort the list.", "error");
        return;
    }

    names.sort((a, b) => a.localeCompare(b, undefined, {
        sensitivity: "base",
        numeric: true
    }));

    isSorted = true;
    listStatus.textContent = "Sorted A to Z";
    renderNames();
    showMessage("Names sorted alphabetically from A to Z.", "success");
}

function deleteName(index) {
    const removedName = names[index];
    names.splice(index, 1);
    isSorted = false;
    listStatus.textContent = "Original order";
    renderNames();
    showMessage(`"${removedName}" has been deleted.`, "success");
}

function resetNames() {
    names = [...initialNames];
    isSorted = false;
    listStatus.textContent = "Original order";
    renderNames();
    nameInput.value = "";
    showMessage("The original sample names have been restored.", "success");
}

function clearNames() {
    names = [];
    isSorted = false;
    listStatus.textContent = "Empty list";
    renderNames();
    showMessage("All names have been cleared.", "success");
}

nameForm.addEventListener("submit", addName);
document.getElementById("sortButton").addEventListener("click", sortNames);
document.getElementById("resetButton").addEventListener("click", resetNames);
document.getElementById("clearButton").addEventListener("click", clearNames);

renderNames();
