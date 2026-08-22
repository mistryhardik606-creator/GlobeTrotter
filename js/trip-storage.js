const TRIPS_KEY = "globeTrotterTrips";

function getTrips() {
    try {
        const storedTrips = localStorage.getItem(TRIPS_KEY);

        if (!storedTrips) {
            return [];
        }

        const trips = JSON.parse(storedTrips);

        return Array.isArray(trips) ? trips : [];

    } catch (error) {
        console.error("Unable to load trips:", error);
        return [];
    }
}

function saveTrips(trips) {
    localStorage.setItem(
        TRIPS_KEY,
        JSON.stringify(trips)
    );
}

function addTrip(trip) {
    const trips = getTrips();

    trips.push(trip);

    saveTrips(trips);

    return trip;
}

function deleteTrip(tripId) {
    const trips = getTrips();

    const updatedTrips = trips.filter(function(trip) {
        return trip.id !== tripId;
    });

    saveTrips(updatedTrips);
}

function getTripById(tripId) {
    const trips = getTrips();

    return trips.find(function(trip) {
        return trip.id === tripId;
    });
}
