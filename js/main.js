const banner_list = new Swiper(".banner_list", {
    loop: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    }

})

//banner

$(".pause").click(function () {
    banner_list.autoplay.stop();
    $(".pause").hide();
    $(".play").show();
})

$(".play").click(function () {
    banner_list.autoplay.start();
    $(".play").hide();
    $(".pause").show();
})

//menu
const menu_list = new Swiper(".menu_list", {
    loop: true,

    breakpoints: {
        1200: {
            slidesPerView: 4,
        },

        800: {
            slidesPerView: 3.5,
        },
        0: {
            slidesPerView: 2,
        },
    },
    spaceBetween: 30,
    centeredSlides: true,
    speed: 1000,
    autoplay: {
        delay: 3000,
    },
    pagination: {
        el: ".swiper-pagination",
        type: "progressbar",
    },
})

//new
$(".new_btn>button").click(function () {
    let num = $(this).index();
    $(".new_img li").eq(num).stop().fadeIn(500);
    $(".new_img li").eq(num).siblings().stop().fadeOut(500);
    $(this).addClass("active");
    $(this).siblings().removeClass("active");
    console.log(num);
}) 
