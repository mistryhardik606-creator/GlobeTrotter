const TRIPS_KEY = "globeTrotterTrips";
const FAVORITES_KEY = "globeTrotterFavorites";

function getTrips() {

    try {

        const data = localStorage.getItem(TRIPS_KEY);

        if (!data) {
            return [];
        }

        const trips = JSON.parse(data);

        return Array.isArray(trips) ? trips : [];

    } catch (error) {

        console.error("Trip loading error:", error);

        return [];
    }
}


function saveTrips(trips) {

    localStorage.setItem(
        TRIPS_KEY,
        JSON.stringify(trips)
    );
}


function getFavorites() {

    try {

        const data = localStorage.getItem(FAVORITES_KEY);

        if (!data) {
            return [];
        }

        const favorites = JSON.parse(data);

        return Array.isArray(favorites) ? favorites : [];

    } catch (error) {

        return [];
    }
}


function saveFavorites(favorites) {

    localStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(favorites)
    );
}
