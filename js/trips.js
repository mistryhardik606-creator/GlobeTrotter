const tripsContainer =
    document.getElementById("tripsContainer");


function displayTrips() {

    const trips = getTrips();

    tripsContainer.innerHTML = "";


    if (trips.length === 0) {

        tripsContainer.innerHTML = `
            <div class="feature-card">
                <h2>No trips yet 🌍</h2>
                <p>Create your first trip!</p>
            </div>
        `;

        return;
    }


    trips.forEach(trip => {

        const card =
            document.createElement("div");

        card.className = "feature-card";


        card.innerHTML = `

            <h2>${trip.title}</h2>

            <p>
                📍 ${trip.destination}
            </p>

            <p>
                📅 ${trip.startDate}
                →
                ${trip.endDate}
            </p>

            <p>
                ${trip.description || ""}
            </p>

            <button
                class="btn secondary"
                onclick="deleteTrip(${trip.id})"
            >
                Delete
            </button>

        `;


        tripsContainer.appendChild(card);

    });
}


function deleteTrip(id) {

    const trips = getTrips();

    const updatedTrips =
        trips.filter(trip => trip.id !== id);

    saveTrips(updatedTrips);

    displayTrips();
}


displayTrips();
