document.addEventListener("DOMContentLoaded", function () {

    console.log("🌍 GlobeTrotter loaded successfully!");

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            button.style.transform = "scale(0.97)";

            setTimeout(function () {
                button.style.transform = "";
            }, 120);

        });

    });

});
