// (function ($) {
// 	"use strict";

//     jQuery(document).ready(function($){

// 				//===== Sticky Menu-Bar Start
// 			$(window).on('scroll',function(event) {    
// 				var scroll = $(window).scrollTop();
// 					if (scroll < 100) {
// 						$(".header-bar-area").removeClass("sticky");
// 					}else{
// 						$(".header-bar-area").addClass("sticky");
// 					}
// 				});
// 			//===== Sticky Menu-Bar End


// 	});



//     jQuery(window).load(function(){


//     });


// }(jQuery));	




$(document).ready(function(){


  $(".animation-1").click(function(){
    $(".dark_theme_btn").slideToggle("slow");
  });



  $(".review-carousel").owlCarousel({
    autoplay: true,
    dots: true,
    loop: true,
    responsive: {
      0: {
        items: 1
      },
      800: {
        items: 2
      },
      1000: {
        items: 3
      }
    }

    
  });


















});

let toggle = document.querySelector('.dark_theme_btn_b');

toggle.addEventListener('click', function () {
	document.body.classList.toggle('darkthemeruhul');

	
})

document.querySelector('.menu_btn_br_b').addEventListener("click", function () {

  document.querySelector('.body').classList.add("bodystyle");
  document.querySelector('.overly').classList.add("overly_body");
  document.querySelector('.main_header_area').style.left="0";

})

document.querySelector('.overly').addEventListener("click", function () {
  document.querySelector('.main_header_area').style.left="-320px";
  document.querySelector('.body').classList.remove("bodystyle");
  document.querySelector('.overly').classList.remove("overly_body");


})



const typed3 = new Typed('#typed3', {
  strings: [


    'Ruhul Amin .',
    'Full-Stack Web Developer .',
    'Wordpress Customizer .',
    'Seo Expart .',
    'Electrical Engineer .'



  ],
  typeSpeed: 40,
  backSpeed: 0,
  smartBackspace: true,
  loop: true
});


$(document).ready(function () {
  // mix it up//
  var mixer = mixitup('.portfolio_filtar_container');


})