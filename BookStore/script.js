let ArrProducts = [
    {
        id: 1,
        name: "Nettle & Bone",
        image: "img2.jpg",
        price: "5.99",
        rating: 4.80,
    },
    {
        id: 2,
        name: "The Hacienda",
        image: "img3.jpg",
        price: "4.99",
        rating: 3.84,
    },
    {
        id: 3,
        name: "House of Hunger",
        image: "img4.jpg",
        price: "8.99",
        rating: 4.42,
    },
    {
        id: 4,
        name: "A House with Good Bones",
        image: "img5.jpg",
        price: "12.99",
        rating: 4.67,
    },
    {
        id: 5,
        name: "Vampires of El Norte",
        image: "img6.jpg",
        price: "13.99",
        rating: 4.89,
    },
    {
        id: 6,
        name: "The Haunting of Alejandra",
        image: "img7.jpg",
        price: "6.99",
        rating: 3.65,
    },
    {
        id: 7,
        name: "The Book Eaters",
        image: "img8.jpg",
        price: "6.99",
        rating: 3.65,
    },
    {
        id: 8,
        name: "Thornhedge",
        image: "img9.jpg",
        price: "6.99",
        rating: 3.65,
    },
    {
        id: 9,
        name: "Starling House",
        image: "img10.jpg",
        price: "6.99",
        rating: 3.65,
    },
    {
        id: 10,
        name: "A Sorceress Comes to Call",
        image: "img11.jpg",
        price: "6.99",
        rating: 3.65,
    },
    {
        id: 11,
        name: "The Haunting of Alejandra",
        image: "img7.jpg",
        price: "6.99",
        rating: 3.65,
    },
    {
        id: 12,
        name: "House of Hunger",
        image: "img4.jpg",
        price: "8.99",
        rating: 4.42,
    },
    {
        id: 13,
        name: "Thornhedge",
        image: "img9.jpg",
        price: "6.99",
        rating: 3.65,
    },
    {
        id: 14,
        name: "A House with Good Bones",
        image: "img5.jpg",
        price: "12.99",
        rating: 4.67,
    },
    {
        id: 15,
        name: "Nettle & Bone",
        image: "img2.jpg",
        price: "5.99",
        rating: 4.80,
    },
    {
        id: 16,
        name: "Vampires of El Norte",
        image: "img6.jpg",
        price: "13.99",
        rating: 4.89,
    },
    {
        id: 17,
        name: "The Hacienda",
        image: "img3.jpg",
        price: "4.99",
        rating: 3.84,
    },
    {
        id: 18,
        name: "Starling House",
        image: "img10.jpg",
        price: "6.99",
        rating: 3.65,
    },
    {
        id: 19,
        name: "The Book Eaters",
        image: "img8.jpg",
        price: "6.99",
        rating: 3.65,
    },
    {
        id: 20,
        name: "A Sorceress Comes to Call",
        image: "img11.jpg",
        price: "6.99",
        rating: 3.65,
    },
];

const body = document.querySelector("body"),
    products = document.querySelector(".products"),
    productList = document.querySelector(".productList"),
    quantity = document.querySelector(".quantity"),
    total = document.querySelector(".totalPrice"),
    searchBtn = document.querySelector(".search.btn"),
    searchInput = document.querySelector(".search-input"),
    items = document.querySelectorAll(".carousel-item"),
    sliderInner = document.querySelector(".slider-inner"),
    prevBtn = document.querySelector(".prev"),
    nextBtn = document.querySelector(".next"),
    shoppingBasket = document.querySelector(".shoppingBasket"),
    closeCart = document.querySelector(".close"),
    checkbox = document.getElementById("checkbox");

let checkOutList = [];

checkbox.addEventListener("change", () => {
    document.body.classList.toggle("dark");
});

function safeClick(selector, handler) {
    const el = document.querySelector(selector);
    if (el) el.onclick = handler;
};

safeClick('.shoppingBasket', () => body.classList.add('active'));
safeClick('.close', () => body.classList.remove('active'));

function onInIt() {
    ArrProducts.forEach((item, key) => {
        let div = document.createElement("div");
        div.classList.add("item");

        let star = "";
        for (let i = 0; i < item.rating; i++) {
            star += `<i class="ri-star-fill"></i>`;
        }

        div.innerHTML = `
        <img src="items/${item.image}" alt="${item.name}" />
        <div class="name">${item.name}</div>
        <div>${star}</div>
        <div class="price"><small>$</small>${item.price}</div>
        <button onclick="addToCart(${key})"><i class="ri-shopping-bag-line"></i>Add to Cart</button>
        `;
        products.appendChild(div);
    });
}
onInIt();

function addToCart(Id) {
    if (checkOutList[Id] == null) {
        checkOutList[Id] = ArrProducts[Id];
        checkOutList[Id].quantity = 1;
    }
    else {
        checkOutList[Id].quantity += 1;
    }
    reloadCart();
};

function reloadCart() {
    productList.innerHTML = "";
    let count = 0;
    let totalPrice = 0;

    checkOutList.forEach((item, key) => {
        totalPrice += parseInt(item.price * item.quantity);
        count += item.quantity;
        let li = document.createElement("li");
        li.innerHTML = `
            <img src="items/${item.image}"/>
            <div>${item.name}</div>
            <div class="count">$${item.price}</div>
            <div>
                <button onclick="changeQuantity(${key},${item.quantity - 1})">-</button>
                <div class="count">${item.quantity}</div>
                <button onclick="changeQuantity(${key},${item.quantity + 1})">+</button>
            </div>
            `
        productList.appendChild(li);
    });
    total.innerHTML = `<small>Subtotal (${count} items) = $ </small>` + totalPrice;
    quantity.innerHTML = count;
};

function changeQuantity(key, quantity) {
    if (quantity == 0) {
        delete checkOutList[key];
    }
    else {
        checkOutList[key].quantity = quantity;
    }
    reloadCart();
};

// Carousel logic
let currentIndex = 0;
const firstItem = items[0].cloneNode(true);
const lastItem = items[items.length - 1].cloneNode(true);

sliderInner.appendChild(firstItem);
sliderInner.insertBefore(lastItem, sliderInner.firstChild);

// Update the number of items
updatedItems = document.querySelectorAll('.carousel-item');

function showSlide(index) {
    // If index is out of bounds (we are at the clone), reset to the original position
    if (index >= updatedItems.length - 1) {
        currentIndex = 0;
        sliderInner.style.transition = 'none';
        sliderInner.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Wait for the next tick (after the reset) and re-enable smooth transition
        setTimeout(() => {
            sliderInner.style.transition = 'transform 0.5s ease-in-out';
        }, 50);
    } else if (index < 0) {
        currentIndex = updatedItems.length - 2;
        sliderInner.style.transition = 'none';
        sliderInner.style.transform = `translateX(-${currentIndex * 100}%)`;

        setTimeout(() => {
            sliderInner.style.transition = 'transform 0.5s ease-in-out';
        }, 50);
    } else {
        // Normal transition for valid items
        sliderInner.style.transform = `translateX(-${currentIndex * 100}%)`;
    }
};

prevBtn.addEventListener('click', () => {
    currentIndex--;
    showSlide(currentIndex);
});

nextBtn.addEventListener('click', () => {
    currentIndex++;
    showSlide(currentIndex);
});
showSlide(currentIndex);

// Auto slide functionality
setInterval(() => {
    currentIndex++;
    showSlide(currentIndex);
}, 4000);

// Function to render products
function renderProducts(filteredProducts) {
    products.innerHTML = "";

    if (filteredProducts.length === 0) {
        products.innerHTML = "<p>No products found.</p>";
    } else {
        filteredProducts.forEach((item, key) => {
            let div = document.createElement("div");
            div.classList.add("item");

            let star = "";
            for (let i = 0; i < Math.floor(item.rating); i++) {
                star += `<i class="ri-star-fill"></i>`;
            }

            div.innerHTML = `
            <img src="items/${item.image}" alt="${item.name}" />
            <div class="name">${item.name}</div>
            <div>${star}</div>
            <div class="price"><small>$</small>${item.price}</div>
            <button onclick="addToCart(${key})"><i class="ri-shopping-bag-line"></i>Add to Cart</button>
            `;

            products.appendChild(div);
        });
    }
};

// Function to handle search input
searchInput.addEventListener("input", search);

function search() {
    let query = searchInput.value.toUpperCase();

    // If the input is empty, show all productslet
    if (query === "") {
        renderProducts(ArrProducts);
    } else {
        filteredProducts = ArrProducts.filter(item => {
            return item.name.toUpperCase().includes(query); // Filter based on search query
        });
        renderProducts(filteredProducts);
    }
};

// For clearing the search bar, reset and show all products again
searchInput.addEventListener("focus", () => {
    if (searchInput.value === "") {
        renderProducts(ArrProducts);
    }
});