/* Builds the DOM card for one place on the discover page. */

export function discoverCard(place) {
	const card = document.createElement("article");
	card.classList.add("discover-card", "card");

	const title = document.createElement("h2");
	title.classList.add("card-title");
	title.textContent = place.name;

	const figure = document.createElement("figure");
	const image = document.createElement("img");
	image.src = `images/${place.image}`;
	image.alt = place.name;
	image.loading = "lazy";
	figure.appendChild(image);

	const address = document.createElement("address");
	address.textContent = place.address;

	const description = document.createElement("p");
	description.textContent = place.description;

	const button = document.createElement("button");
	button.type = "button";
	button.classList.add("btn");
	button.textContent = "Learn More";

	card.append(title, figure, address, description, button);
	return card;
}
