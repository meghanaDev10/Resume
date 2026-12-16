
$(document).ready(function () {

    // Display the current year
    $("#year").text(new Date().getFullYear());

    // Highlight the active navigation link
    let currentPage = window.location.pathname.split("/").pop();

    $("nav a").each(function () {
        if ($(this).attr("href") === currentPage) {
            $(this).css("color", "#f6c85f");
        }
    });

});
