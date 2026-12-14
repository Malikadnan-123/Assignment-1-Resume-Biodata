$(function () {
  $("#year").text(new Date().getFullYear());
  $(".card").hide().each(function (index) {
    $(this).delay(index * 90).fadeIn(350);
  });
});