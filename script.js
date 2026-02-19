const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1999,
        category: "electronics",
        image: "https://tse2.mm.bing.net/th/id/OIP.LjnaGH1l0AUhLMCw-hdh5gHaId?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2999,
        category: "electronics",
        image: "https://m.media-amazon.com/images/I/61ZjlBOp+rL.jpg"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 2499,
        category: "fashion",
        image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jphttps://tse2.mm.bing.net/th/id/OIP.SwIKjtvF3YIAfmV6gEkaLAHaG1?cb=defcachec2&rs=1&pid=ImgDetMain&o=7&rm=3g"
    },
    {
        id: 4,
        name: "Backpack",
        price: 1499,
        category: "accessories",
        image: "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_.jpghttps://tse3.mm.bing.net/th/id/OIP.cwflBOT5jqlE2xjoyfikqAHaIF?cb=defcachec2&w=990&h=1081&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        price: 1799,
        category: "electronics",
        image: "https://static1.makeuseofimages.com/wordpress/wp-content/uploads/2021/11/TREBLAB-HD77-Black.jpg"
    },
    {
        id: 6,
        name: "Casual T-Shirt",
        price: 799,
        category: "fashion",
        image: "https://i.pinimg.com/originals/74/26/ab/7426abe5eb2fdf40432a7c082d335b85.jpg"
    }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const wishlistItems = document.getElementById("wishlist-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const wishlistCount = document.getElementById("wishlist-count");

function displayProducts(list = products) {
    productList.innerHTML = "";
    list.forEach(p => {
        productList.innerHTML += `
        <div class="product">
            <img src="${p.image}">
            <h3>${p.name}</h3>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="addToWishlist(${p.id})">❤️ Wishlist</button>
        </div>`;
    });
}

function addToCart(id) {
    const item = cart.find(p => p.id === id);
    if (item) item.qty++;
    else cart.push({ ...products.find(p => p.id === id), qty: 1 });

    saveData();
    renderCart();
}

function addToWishlist(id) {
    if (!wishlist.find(p => p.id === id)) {
        wishlist.push(products.find(p => p.id === id));
    }

    saveData();
    renderWishlist();
}

function renderCart() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}">
            <div>
                <strong>${item.name}</strong><br>
                ₹${item.price} × ${item.qty}<br>
                <strong>₹${item.price * item.qty}</strong>
            </div>
            <button onclick="removeFromCart(${item.id})">X</button>
        </div>`;
    });

    cartTotal.textContent = total;
    cartCount.textContent = cart.reduce((a, b) => a + b.qty, 0);
}

function renderWishlist() {
    wishlistItems.innerHTML = "";

    wishlist.forEach(item => {
        wishlistItems.innerHTML += `
        <div class="cart-item">
            <img src="${item.image}">
            <div>
                <strong>${item.name}</strong><br>
                ₹${item.price}
            </div>
            <button onclick="removeFromWishlist(${item.id})">X</button>
        </div>`;
    });

    wishlistCount.textContent = wishlist.length;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveData();
    renderCart();
}

function removeFromWishlist(id) {
    wishlist = wishlist.filter(item => item.id !== id);
    saveData();
    renderWishlist();
}

function saveData() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function toggleCart() {
    document.getElementById("cart").classList.toggle("active");
}

function toggleWishlist() {
    document.getElementById("wishlist").classList.toggle("active");
}

function toggleTheme() {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark"));
}

if (localStorage.getItem("theme") === "true") {
    document.body.classList.add("dark");
}

document.getElementById("search").addEventListener("input", e => {
    const value = e.target.value.toLowerCase();
    displayProducts(products.filter(p =>
        p.name.toLowerCase().includes(value)
    ));
});

document.getElementById("category-filter").addEventListener("change", e => {
    if (e.target.value === "all") displayProducts();
    else displayProducts(products.filter(p =>
        p.category === e.target.value
    ));
});

displayProducts();
renderCart();
renderWishlist();
