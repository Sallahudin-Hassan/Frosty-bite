const hamburger = document.querySelector(".hamburger");
const mobileList = document.getElementById("mobileNavList");

const mobileListAll = document.querySelectorAll(".mobile-list a");
const closeBtn = document.getElementById("closeBtn");



hamburger.addEventListener("click", ()=>{
    mobileList.classList.add("active")
})

closeBtn.addEventListener("click", ()=>{
    mobileList.classList.remove("active")
})


mobileListAll.forEach(link => {
    link.addEventListener("click", () => {
        // Click hote hi active class hata do taake menu band ho jaye
        mobileList.classList.remove("active");
    });
});





const heroAni = ()=>{

var tl = gsap.timeline();

    tl.from(".nav-container, .logo, .nav-list, .nav-btns",{
    y:-150,
    duration:1,
    delay:0.5,
    opacity:0,
    stagger:0.3,
})

tl.from(".hero-content", {
    x: -200,
    opacity: 0,
    duration: 1,
    stagger: 0.1
}, "-=2")

tl.from(".hero-content > *", { // The "> *" selects all direct children
    x: -200,
    opacity: 0,
    duration: 1,
    stagger: 0.2 // Reduced slightly for better feel
});
tl.from(".hero-images",{
    opacity:0,
    scale:1.1

})


tl.from(".hero-images .top-tag",{
    opacity:0,
    x:100,

})

tl.from(".hero-images .bottom-tag",{
    opacity:0,
    x:-100

}, "-=0.5")



}

// // heroAni();

// var tl2 = gsap.timeline({
//     scrollTrigger:{
//         trigger:"menu-section",
//         scroller:"body",
//         markers:true,
//         start:"top 50%",
//         end:"top 0",
//         scrab:2


//     }
// });



// tl2.from(".sep-left",{
//     x:-100,
// })