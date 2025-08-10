import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotalAmount");

let cart = [];


async function loadProducts() {
    const querySnapshot = await getDocs(collection(db, "products"));
    productList.innerHTML = "";
    querySnapshot.forEach((docSnap) => {
        const data = docSnap.data();
        productList.innerHTML += `
          <div class="col-md-3">
            <div class="card mb-3">
              <img src="${data.image}" class="card-img-top" height="150">
              <div class="card-body">
                <h5>${data.name}</h5>
                <p>${data.description}</p>
                <p><b>Rs.${data.price}</b></p>
                <button class="btn btn-primary btn-sm" onclick="addToCart('${data.name}',${data.price})">Add to Cart</button>
                <button class="btn btn-success btn-sm">Buy Now</button>
              </div>
            </div>
          </div>
        `;
    });
}
loadProducts();


window.addToCart = (name, price) => {
    const existing = cart.find(item => item.name === name);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ name, price, qty: 1 });
    }
    updateCartUI();
};


function updateCartUI() {
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        cartItems.innerHTML += `
            <li class="dropdown-item d-flex justify-content-between align-items-center">
                ${item.name} (x${item.qty})
                <span>Rs.${item.price * item.qty}</span>
            </li>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = `<li class="dropdown-item text-muted">Cart is empty</li>`;
    }

    cartTotal.innerText = "Rs." + total;
}


window.buyNow = () => {
    alert("Purchase Successful!")

    // cart = [];
    // updateCartUI();
};
