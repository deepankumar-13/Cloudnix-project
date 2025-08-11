$(document).ready(function () {
  $(".btn-apply").click(function () {
    $(".theme-card").removeClass("selected");
    $(".btn-apply").html("Apply");
    $(this).closest(".theme-card").addClass("selected");
    $(this).html("&#10004;");
  });
  $(".btn-next").click(function () {
    const currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "index.html" || currentPage === "") {
      window.location.href = "page2.html";
    } else if (currentPage === "page2.html") {
      window.location.href = "page3.html";
    } else if (currentPage === "page3.html") {
      alert("You are on the last page!");
    }
  });
  $(".btn-back").click(function () {
    window.history.back();
  });

});
