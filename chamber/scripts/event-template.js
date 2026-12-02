/* Builds the card markup (template) for one upcoming event. */

export function eventCard(event) {
	return `
		<article class="event-card card">
			<p class="card-title">${event.when}</p>
			<div class="event-body">
				<h3>${event.name}</h3>
				<p class="event-venue card-highlight">${event.venue}</p>
				<p class="event-note">${event.note}</p>
				<p class="event-tag"><span class="badge ${event.tagClass}">${event.tag}</span></p>
			</div>
		</article>`;
}
