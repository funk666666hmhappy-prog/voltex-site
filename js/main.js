$(function () {

  $(".hamburger").on("click", function () {
    $("header").toggleClass("open");
  });

  $("#mask").on("click", function () {
    $("header").removeClass("open");
  });

  $(".menu-list a").on("click", function () {
    $("header").removeClass("open");
  });

  $('a[href^="#"]').click(function () {
  
    let href = $(this).attr("href");
    
    let target = $(href == "#" || href == "" ? "html" : href);

    let position = target.offset().top;
    
    $("html, body").animate({ scrollTop: position - 80 }, 600, "swing");
    return false;
  });


  $(window).on("scroll load", function () {

    $(".review1").each(function () {
      var scroll = $(window).scrollTop();
      var target = $(this).offset().top;
      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + $(this).outerHeight()) {
        $(this).addClass("slide-left");
      }
    });

    $(".review2").each(function () {
      var scroll = $(window).scrollTop();
      var target = $(this).offset().top;
      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + $(this).outerHeight()) {
        $(this).addClass("slide-right");
      }
    });

    $("#about .about-box .item h3, #about .about-box .item p").each(function () {
      var scroll = $(window).scrollTop();
      var target = $(this).offset().top;
      var windowHeight = $(window).height();

      if (scroll > target - windowHeight + 100) {
        $(this).css({ opacity: 1, transform: "translateY(0)" });
      }
    });

  });

});
