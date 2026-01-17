const mukafatlarSlayderi = new Swiper(".mukafatlarSwiper", {
    slidesPerView:5,
   
  
    pagination: {
        el:".swiper-pagination",
        clickable:true
    },

    breakpoints: {
        320: {
            slidesPerView:1
        },

        768: {
            slidesPerView:3
        },

        1200: {
            slidesPerView:4
        }
    }
})
AOS.init(   
) 
/*const faBarsBtn =document.querySelector(".fa-bars");
const mobileMenuDiv=document .querySelector(".mobile-menu");

faBarsBtn.addEventListener(".click", function(){
  mobileMenuDivi.classlist.add("aktiv")
})

CloseBtn.addEventListener(".click", function(){
  mobileMenuDivi.classlist.remove("active")
})*/

const menuBtn = document.querySelector(".fa-bars");
const mobileMenuDiv = document.querySelector(".mobile-menu");
const closeBtn = document.querySelector(".fa-xmark");
const openMenu = () => mobileMenuDiv.classList.add("active");
menuBtn.addEventListener("click", openMenu); 
const closeMenu = () => mobileMenuDiv.classList.remove("active");
closeBtn.addEventListener("click", closeMenu);

 
const melumatlarinYerleseceyiDiv = document.querySelector(".blog-right-side")

window.addEventListener("DOMContentLoaded",getMelumatlariGetir)
 async function getMelumatlariGetir() {
    const url = "assets/data.json"

    try{
     const cavab = await fetch(url)
     const melumatlar=  await cavab.json()
for(let i=0; i<melumatlar.length;i++){
    melumatlarinYerleseceyiDiv.innerHTML+=
      `<div class="blog py-4 border-bottom">
<h6 class="text-secondary">${melumatlar[i].published_date}</h6>
<h2 class="text-white py-4">${melumatlar[i]["news-header"]}</h2>
<a href="" class="text-white text-decoration-none">Read the article <img src="./assets/images/API/ox.svg"class="ms-1" alt=""></a>
</div>`

}
    }

    catch(xeta){
    console.log("Xetanin sebebi:"+xeta)
    }

 }


const proyektSwiper = new Swiper(".proyektlerinSwiperi", {
    slidesPerView: 3,
    spaceBetween: 30,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },


    navigation: {
        nextEl: ".right",
        prevEl: ".left",
      },


      breakpoints: {
        320: {
          slidesPerView: 1,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 40,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 50,
        },
      },
  });

  new Accordion(".accordion-left");
  new Accordion(".accordion-right");
 
  const swiper = new Swiper(".samireswiper", {
    slidesPerView: 3,
    spaceBetween: 30,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });


  const brendsSwiper = new Swiper(".brends-logos", {
    slidesPerView: 3,
    spaceBetween: 75,
    loop: true,
    autoplay: {
      delay: 1700,
    },
    speed: 3000,
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 3 },
      1200: { slidesPerView: 3 },
    },
  });


  

/*const faBarsBtn = document.querySelector(".fa-bars");
const faBarsBtn = document.querySelector(".fa-bars");
const faXmarkBtn = document.querySelector(".fa-xmark");
faBarsBtn.addEventListener("click", function() { navbarDiv.classList.add("aktiv"); });
faXmarkBtn.addEventListener("click", function() { navbarDiv.classList.remove("aktiv"); });*/