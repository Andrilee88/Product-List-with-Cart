const menuList = document.getElementById("menuList");
const cartContainer = document.getElementById("cartContainer");
const modalContainer = document.getElementById("modalContainer")

let cart = [];
let products = [];

// Fetching data from JSON file
fetch('data.json')
    .then(res => res.json())
    .then(data => {
        products = data;
        renderAll();
    });

// Render all function
function renderAll() {
    renderMenu();
    renderCart();
}

// Render Menu List
function renderMenu() {
    menuList.innerHTML = products.map(item => {
        const inCart = cart.find(c => c.name === item.name);
            return ` 
        <div>
            <div class="relative group">
                <picture>
                    <source media="(min-width: 1440px)" srcset="${item.image.desktop}" />
                    <source media="(min-width: 768px)" srcset="${item.image.tablet}" />
                    <img class="w-full h-full rounded-lg ${inCart ? 'outline-4 outline-red' : ''}" src="${item.image.mobile}" alt="${item.name}" />
                </picture>

                ${inCart ? `
                    <div class="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 py-3 w-[160px] bg-red rounded-full flex flex-row gap-5 justify-evenly items-center">
                        <button class="decrease w-[17.5px] h-[17.5px] rounded-full border border-white flex items-center justify-evenly transition hover:cursor-pointer" 
                            data-name="${item.name}">
                            <img src="/assets/images/icon-decrement-quantity.svg" alt="Decrement"/>
                        </button>
                        <span class="tp-4-bold text-white w-6 text-center">${inCart.quantity}</span>
                        <button class="increase w-[17.5px] h-[17.5px] rounded-full border border-white flex items-center justify-center transition hover:cursor-pointer text-white" 
                            data-name="${item.name}">
                            <img src="/assets/images/icon-increment-quantity.svg" alt="Increment"/>
                        </button>
                    </div>
                ` : `
                    <button 
                        class="add absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[160px] p-3 bg-white border-rose-400 border rounded-full flex items-center justify-center gap-2 tp-4 text-rose-900
                        hover:cursor-pointer"
                        type="button"
                        data-name="${item.name}"
                        data-price="${item.price}">
                        <span>
                            <img src="/assets/images/icon-add-to-cart.svg" alt="Add to Cart" />
                        </span>
                        Add to Cart
                    </button>
                `}
            </div>
            <div class="flex flex-col gap-1 mb-6">
                <h2 class="tp-4 text-rose-500 mt-12">${item.category}</h2>
                <p class="tp-3 text-rose-900">${item.name}</p>
                <p class="tp-3 text-red">$${item.price.toFixed(2)}</p>
            </div>
        </div>
        `;
    }).join("");
}

// Render Cart function
function renderCart() {
    if(cart.length === 0) {
        cartContainer.innerHTML = `
        <div class="w-[327px] bg-white p-6 flex flex-col gap-6 md:w-full">
            <h2 class="tp-2 text-red">Your Cart (0)</h2>
            <div class="flex flex-col items-center justify-center mt-4">
                <img class="my-4" src="/assets/images/illustration-empty-cart.svg" alt="Empty Cart" />
                <p class="tp-4-bold text-rose-500">Your added items will appear here</p>
            </div>
        </div>
        `;
        return;
    }
    
    let total = 0;
    cartContainer.innerHTML = `
    <div class="w-[327px] bg-white p-6 flex flex-col gap-6 md:w-full">
        <h2 class="tp-2 text-red" >Your Cart (${cart.length})</h2>
        <div>
            ${cart.map(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;
                return `
                <div class="my-4">
                    <div class="flex justify-between items-center gap-4">
                        <div class="flex flex-col gap-2">
                            <h2 class="tp-4-bold text-rose-900">${item.name}</h2>
                            <div class="flex gap-2">
                                <p class="tp-4-bold text-red">${item.quantity}x</p>
                                <p class="tp-4 text-rose-500">@ $${item.price.toFixed(2)}</p>
                                <p class="tp-4-bold text-rose-500">$${itemTotal.toFixed(2)}</p>
                            </div>
                        </div>
                        <button class="remove w-[17.5px] h-[17.5px] rounded-full border border-rose-400 flex items-center justify-center transition hover:cursor-pointer text-white"
                            data-name="${item.name}">
                            <img src="/assets/images/icon-remove-item.svg" alt="Icon Remove item" />
                        </button>
                    </div>
                </div>
                <div class="border-b border-rose-100"></div>
                `
            }).join("")}
        </div>
        <div class="flex justify-between items-center">
            <p class="tp-4 text-rose-900">Order Total</p>
            <p class="tp-2 text-rose-900">$${total.toFixed(2)}</p>
        </div>
        <div class="w-[279] bg-rose-50 rounded-lg p-4">
            <p class="tp-4 flex gap-2 items-center justify-center"><span><img src="/assets/images/icon-carbon-neutral.svg" alt="Carbon Neutral" /></span>This is a<span class="tp-4-bold">carbon-neutral</span>delivery</p>
        </div>
        <button class="w-full py-4 rounded-full bg-red tp-3 text-white hover:cursor-pointer transition">Confirm Order</button>
    </div>
    `;
};

// Modal Container
function renderModal() {
    if(cart.length === 0) {
        modalContainer.innerHTML = "";
        return;
    }

    let total = 0;
    const itemsHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        const product = products.find(p => p.name === item.name);

        return `
            <div>
                <div class="flex items-center justify-between">
                    <div class="flex gap-4">
                        <img class="rounded-sm w-[48px] h-[48px]" src="${product.image.thumbnail}" alt="${item.name}" />
                        <div class="flex flex-col">
                            <p class="tp-4-bold text-rose-900">${item.name}</p>
                            <div class="flex gap-2">
                                <p class="tp-4-bold text-red">${item.quantity}x</p>
                                <p class="tp-4 text-rose-500">@ $${item.price.toFixed(2)}</p>
                            </div>
                        </div>
                    </div>
                    <p class="tp-3 text-rose-900">$${itemTotal.toFixed(2)}</p>
                </div>
                <div class="border-b border-rose-100 my-4"></div>
            </div>
        `;
    }).join("");

    modalContainer.innerHTML = `
        <!-- Overlay -->
        <div id="overlay" class="fixed backdrop-brightness-50 inset-0 bg-opacity-50 flex items-center justify-center z-50 opacity-0 transition-opacity duration-300">
            <!-- Modal Box -->
            <div id="orderModal" class="bg-white rounded-lg shadow-lg max-w-md w-full p-6 mx-4 transform scale-90 opacity-0 transition-all duration-300">
                <div class="flex flex-col gap-6">
                    <img class="w-[42px] h-[42px]" src="/assets/images/icon-order-confirmed.svg" alt="Order Confirmed" />
                    <h2 class="tp-1 text-rose-900 whitespace-nowrap">Order<span class="block md:inline"> Confirmed</span></h2>
                    <p class="tp-3 text-rose-500">We hope you enjoy your food!</p>
                </div>

                <div class="flex flex-col w-full rounded-lg bg-rose-50 p-6 my-6 max-h-64 overflow-y-auto">
                    ${itemsHTML}
                    <div class="flex items-center justify-between">
                        <p class="tp-4 text-rose-900">Order Total</p>
                        <p class="tp-2 text-rose-900">$${total.toFixed(2)}</p>
                    </div>
                </div>

                <button id="newOrder" class="w-full bg-red rounded-full py-4 tp-3 text-white hover:cursor-pointer">
                    Start New Order
                </button>
            </div>
        </div>
    `;

    // Trigger for animation
    requestAnimationFrame(() => {
        document.getElementById("overlay").classList.remove("opacity-0");
        document.getElementById("orderModal").classList.remove("opacity-0", "scale-90");
    });
}

function closeModal() {
    const overlay = document.getElementById("overlay");
    const modal = document.getElementById("orderModal");
    if(!overlay || !modal) return;

    overlay.classList.add("opacity-0");
    modal.classList.add("opacity-0", "scale-90");

    setTimeout(() => {
        modalContainer.innerHTML = "";
    }, 300)
}

// event listener
document.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if(e.target.id === "overlay") {
        closeModal();
        return;
    }

    if(!btn) return;

    if(btn.classList.contains("add")) {
        addToCart(btn.dataset.name, parseFloat(btn.dataset.price))
    } else if (btn.classList.contains("increase")){
        changeQty(btn.dataset.name, 1);
    } else if (btn.classList.contains("decrease")) {
        changeQty(btn.dataset.name, -1);
    } else if (btn.classList.contains("remove")) {
        removeItem(btn.dataset.name);
    } else if(btn.textContent.includes("Confirm Order")) {
        renderModal();
    } else if(btn.id === "newOrder") {
        cart = [];
        renderAll();
        closeModal();
    }
});

// Remove Cart Btn

function removeItem(name) {
    cart = cart.filter(c => c.name !== name);
    renderAll();
}

// Add new item to cart
function addToCart(name, price) {
    const existing = cart.find(c => c.name == name);
    if(existing) {
        existing.quantity += 1;
    } else {
        cart.push({ name, price, quantity: 1 });
    }
    renderAll();
};

// Change quantity of item in cart
function changeQty(name, delta) {
    const item = cart.find(c => c.name === name);
    if(!item) return;
    
    item.quantity += delta;
    if(item.quantity <= 0) {
        cart = cart.filter(c => c.name !== name)
    }
    renderAll();
}