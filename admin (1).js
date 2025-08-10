import { db } from "./firebase.js";
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const productList = document.getElementById("productList");
const saveBtn = document.getElementById("saveProduct");
let editMode = false;
let editId = null;

async function loadProducts() {
    productList.innerHTML = "";
    const querySnapshot = await getDocs(collection(db, "products"));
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
                <button class="btn btn-warning btn-sm" onclick="editProduct('${docSnap.id}','${data.name}','${data.image}','${data.description}',${data.price})">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteProduct('${docSnap.id}')">Delete</button>
              </div>
            </div>
          </div>
        `;
    });
}
loadProducts();

saveBtn.addEventListener("click", async () => {
    const name = document.getElementById("pname").value;
    const image = document.getElementById("purl").value;
    const description = document.getElementById("pdesc").value;
    const price = Number(document.getElementById("pprice").value);

    if (editMode) {
        await updateDoc(doc(db, "products", editId), { name, image, description, price });
        editMode = false;
        editId = null;
    } else {
        await addDoc(collection(db, "products"), { name, image, description, price });
    }
    document.querySelector("#productModal .btn-close")?.click();
    loadProducts();
});

window.deleteProduct = async (id) => {
    await deleteDoc(doc(db, "products", id));
    loadProducts();
};

window.editProduct = (id, name, image, desc, price) => {
    editMode = true;
    editId = id;
    document.getElementById("pname").value = name;
    document.getElementById("purl").value = image;
    document.getElementById("pdesc").value = desc;
    document.getElementById("pprice").value = price;
    new bootstrap.Modal(document.getElementById("productModal")).show();
};
