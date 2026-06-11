let currentUser = null;
let cart = [];
let myProducts = [];
let allProducts = [
    { id: 1, name: "Handmade Silver Necklace", price: 1299, category: "Jewelry", img: "https://picsum.photos/id/201/300/300", desc: "Elegant boho style necklace" },
    { id: 2, name: "Vintage Ceramic Vase", price: 899, category: "Home Decor", img: "https://picsum.photos/id/251/300/300", desc: "Beautiful vintage style" },
    { id: 3, name: "Custom Portrait Sketch", price: 2499, category: "Art", img: "https://picsum.photos/id/133/300/300", desc: "Hand-drawn digital portrait" },
    { id: 4, name: "Minimalist Wall Art", price: 699, category: "Home Decor", img: "https://picsum.photos/id/180/300/300", desc: "Modern printable art" }
];

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
}

function renderProducts(products, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = products.map(product => `
        <div onclick="viewProduct(${product.id})" class="product-card bg-white rounded-3xl overflow-hidden shadow cursor-pointer">
            <img src="${product.img}" class="w-full h-64 object-cover">
            <div class="p-5">
                <p class="font-semibold text-lg">${product.name}</p>
                <p class="text-orange-600 font-bold text-xl mt-2">₹${product.price}</p>
                <p class="text-sm text-gray-500">${product.category}</p>
            </div>
        </div>
    `).join('');
}

function renderCategories() {
    const categories = ["Jewelry", "Home Decor", "Clothing", "Art", "Digital"];
    const container = document.getElementById('categories');
    container.innerHTML = categories.map(cat => `
        <div onclick="filterCategory('${cat}')" class="bg-white p-6 rounded-3xl text-center cursor-pointer hover:bg-orange-50 transition">
            <p class="font-medium">${cat}</p>
        </div>
    `).join('');
}

function filterCategory(cat) {
    const filtered = allProducts.filter(p => p.category === cat);
    renderProducts(filtered, 'featured-products');
}

function searchProducts() {
    const query = document.getElementById('search-input').value.toLowerCase();
    const filtered = allProducts.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.desc.toLowerCase().includes(query)
    );
    renderProducts(filtered, 'featured-products');
}

function viewProduct(id) {
    const product = allProducts.find(p => p.id === id);
    if (!product) return;

    document.getElementById('modal-image').src = product.img;
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-price').textContent = `₹${product.price}`;
    document.getElementById('modal-desc').textContent = product.desc;

    document.getElementById('product-modal').classList.remove('hidden');
    document.getElementById('product-modal').classList.add('flex');
}

function closeProductModal() {
    const modal = document.getElementById('product-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function addToCart() {
    const title = document.getElementById('modal-title').textContent;
    const price = parseInt(document.getElementById('modal-price').textContent.replace('₹', ''));
    
    cart.push({ title, price });
    updateCartCount();
    closeProductModal();
    alert("✅ Item added to cart!");
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function showCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const container = document.getElementById('cart-items');
    
    container.innerHTML = cart.map((item, index) => `
        <div class="flex justify-between items-center">
            <div>
                <p class="font-medium">${item.title}</p>
                <p class="text-orange-600">₹${item.price}</p>
            </div>
            <button onclick="removeFromCart(${index})" class="text-red-500">Remove</button>
        </div>
    `).join('');

    document.getElementById('cart-total').textContent = `₹${cart.reduce((sum, item) => sum + item.price, 0)}`;
    sidebar.classList.remove('hidden');
    sidebar.style.transform = 'translateX(0)';
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    showCart();
}

function checkout() {
    if (cart.length === 0) return;
    alert("🎉 Thank you for your purchase! (Demo - Payment successful)");
    cart = [];
    updateCartCount();
    document.getElementById('cart-sidebar').classList.add('hidden');
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login() {
    currentUser = "Shopper";
    document.getElementById('login-btn').innerHTML = `👋 ${currentUser}`;
    closeLoginModal();
    alert("✅ Logged in successfully!");
}

function showSellPage() {
    if (!currentUser) {
        alert("Please login first to sell items");
        showLoginModal();
        return;
    }
    showSection('sell');
}

function postProduct() {
    const name = document.getElementById('product-name').value;
    const price = document.getElementById('product-price').value;
    const desc = document.getElementById('product-desc').value;
    const category = document.getElementById('product-category').value;

    if (name && price) {
        const newProduct = {
            id: Date.now(),
            name: name,
            price: parseInt(price),
            category: category,
            img: `https://picsum.photos/id/${Math.floor(Math.random()*200)}/300/300`,
            desc: desc
        };
        allProducts.unshift(newProduct);
        myProducts.push(newProduct);
        
        alert("✅ Your item has been listed successfully!");
        document.getElementById('product-name').value = '';
        document.getElementById('product-price').value = '';
        document.getElementById('product-desc').value = '';
        
        showSection('home');
        renderProducts(allProducts, 'featured-products');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
    renderCategories();
    renderProducts(allProducts, 'featured-products');
});