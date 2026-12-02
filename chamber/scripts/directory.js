/* Loads the member data and renders the directory as a card grid or a list. */

import { fetchMembers, prepareMembers } from "./members.js";
import { memberCard, memberRow } from "./directory-template.js";

const gridButton = document.getElementById("grid-view");
const listButton = document.getElementById("list-view");
const directory = document.getElementById("directory");

let members = [];

function renderMembers(template) {
	directory.innerHTML = members.map(template).join("");
}

function showView(view) {
	directory.className = view === "list" ? "list" : "card-grid grid";
	renderMembers(view === "list" ? memberRow : memberCard);
}

async function showDirectory() {
	try {
		members = prepareMembers(await fetchMembers());
		showView("grid");
	} catch (error) {
		directory.textContent = "The member directory could not be loaded.";
		console.error(error);
	}
}

gridButton.addEventListener("click", () => showView("grid"));
listButton.addEventListener("click", () => showView("list"));

showDirectory();
