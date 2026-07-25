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
        mobileList.classList.remove("active");
    });
});

// ---------------Cart Functionality---------------
let cart = [];

const cartToggle = document.getElementById("cartToggle");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cartItems");
const cartBadge = document.getElementById("cartBadge");
const cartTotal = document.getElementById("cartTotal");
const cartFooter = document.getElementById("cartFooter");

function openCart(){
    cartSidebar.classList.add("active");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeCart(){
    cartSidebar.classList.remove("active");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = "";
}

cartToggle.addEventListener("click", (e)=>{
    e.preventDefault();
    openCart();
});

cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Mobile cart toggle
const mobileCartToggle = document.getElementById("mobileCartToggle");
const mobileCartBadge = document.getElementById("mobileCartBadge");

if(mobileCartToggle){
    mobileCartToggle.addEventListener("click", (e)=>{
        e.preventDefault();
        openCart();
    });
}

// Sync mobile badge with desktop badge
function syncMobileBadge(){
    if(mobileCartBadge){
        if(cart.length === 0){
            mobileCartBadge.classList.remove("active");
        } else {
            mobileCartBadge.classList.add("active");
            mobileCartBadge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
        }
    }
}

function updateCartUI(){
    cartItems.innerHTML = "";

    if(cart.length === 0){
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="ri-shopping-cart-2-line"></i>
                <p class="para-gray">Your cart is empty</p>
            </div>`;
        cartBadge.classList.remove("active");
        cartFooter.style.display = "none";
    } else {
        cartBadge.classList.add("active");
        cartFooter.style.display = "block";
        cartBadge.textContent = cart.reduce((sum, item) => sum + item.qty, 0);

        let total = 0;
        cart.forEach(item => {
            total += item.price * item.qty;
            const div = document.createElement("div");
            div.classList.add("cart-item");
            div.innerHTML = `
                <img src="${item.img}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4 class="little-heading">${item.name}</h4>
                    <p class="para-gray">$${item.price} x ${item.qty} = $${item.price * item.qty}</p>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
                    <span class="qty">${item.qty}</span>
                    <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
                </div>
                <i class="ri-delete-bin-line cart-item-remove" data-id="${item.id}"></i>
            `;
            cartItems.appendChild(div);
        });

        cartTotal.textContent = "$" + total;
    }
    syncMobileBadge();
}

// ---------------Toast Functionality---------------
const toast = document.getElementById("toast");
const toastTitle = document.getElementById("toastTitle");
const toastMsg = document.getElementById("toastMsg");

function showToast(name, price){
    toastTitle.textContent = "Added to Cart!";
    toastMsg.textContent = name + " - $" + price;
    toast.classList.add("active");
    setTimeout(()=>{
        toast.classList.remove("active");
    }, 2500);
}

function addToCart(name, price, img){
    const id = name.replace(/\s+/g, "-").toLowerCase();
    const existing = cart.find(item => item.id === id);

    if(existing){
        existing.qty++;
    } else {
        cart.push({ id, name, price: parseInt(price), img, qty: 1 });
    }
    updateCartUI();
    showToast(name, price);

    // Flash animation on badge
    cartBadge.style.transform = "scale(1.4)";
    setTimeout(()=>{ cartBadge.style.transform = "scale(1)"; }, 200);
}

// Event delegation for Add buttons
document.addEventListener("click", (e)=>{
    if(e.target.classList.contains("add-to-cart")){
        e.preventDefault();
        const card = e.target.closest(".menu-card");
        const name = card.dataset.name;
        const price = card.dataset.price;
        const img = card.dataset.img;
        addToCart(name, price, img);
    }
});

// Event delegation for cart item controls
cartItems.addEventListener("click", (e)=>{
    const btn = e.target.closest(".qty-btn");
    const removeBtn = e.target.closest(".cart-item-remove");

    if(btn){
        const id = btn.dataset.id;
        const action = btn.dataset.action;
        const item = cart.find(i => i.id === id);

        if(item){
            if(action === "inc"){
                item.qty++;
            } else if(action === "dec"){
                item.qty--;
                if(item.qty <= 0){
                    cart = cart.filter(i => i.id !== id);
                }
            }
        }
        updateCartUI();
    }

    if(removeBtn){
        const id = removeBtn.dataset.id;
        cart = cart.filter(i => i.id !== id);
        updateCartUI();
    }
});

// Initial render
updateCartUI();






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

heroAni();