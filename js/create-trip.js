const tripForm = document.getElementById("tripForm");

tripForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const trip = {

        id: Date.now(),

        title:
            document.getElementById("tripTitle").value.trim(),

        destination:
            document.getElementById("destination").value.trim(),

        startDate:
            document.getElementById("startDate").value,

        endDate:
            document.getElementById("endDate").value,

        description:
            document.getElementById("description").value.trim(),

        createdAt:
            new Date().toISOString()

    };


    const trips = getTrips();

    trips.push(trip);

    saveTrips(trips);


    alert("Trip created successfully! 🎉");

    window.location.href = "trips.html";

});
