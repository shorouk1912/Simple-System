var productName =document.getElementById("productName");
var productPrice =document.getElementById("productPrice");
var productCategory =document.getElementById("productCategory");
var productDescription = document.getElementById("productDescription");
var productsContainer = [];
if (localStorage.getItem("products") != null) {
    productsContainer = JSON.parse(localStorage.getItem("products"));
    displayProducts();
}
function addProduct()
{
    var product={
        name:productName.value,
        price:productPrice.value,
        category:productCategory.value,
        description:productDescription.value
    }
    productsContainer.push(product);
    localStorage.setItem("products",JSON.stringify(productsContainer));
    clearForm();
    displayProducts();
}
function clearForm() {
    productName.value = "";
    productPrice.value = "";
    productCategory.value = "";
    productDescription.value = "";
}
function deleteProduct(index) {
    productsContainer.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(productsContainer));
    displayProducts();
}
function searchProduct(term) {
    var cartoona = ``;
    for(var i = 0; i < productsContainer.length; i++) {
        if (productsContainer[i].name.toLowerCase().includes(term.toLowerCase())) {
            cartoona +=
            `<tr>
            <td>${i + 1}</td>
            <td>${productsContainer[i].name}</td>
            <td>${productsContainer[i].price}</td>
            <td>${productsContainer[i].category}</td>
            <td>${productsContainer[i].description}</td>
            <td><button onclick="updateProduct(${i})" class="btn btn-outline-warning">Update</button></td>
            <td><button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete</button></td>
            </tr>`
        }
    }
    document.getElementById("tableBody").innerHTML = cartoona;
}
function displayProducts() {
    var table = ``;
    for (var i = 0; i < productsContainer.length; i++) {
        table += `<tr>
        <td>${i + 1}</td>
        <td>${productsContainer[i].name}</td>
        <td>${productsContainer[i].price}</td>
        <td>${productsContainer[i].category}</td>
        <td>${productsContainer[i].description}</td>
        <td><button onclick="updateProduct(${i})" class="btn btn-outline-warning">Update</button></td>
        <td><button onclick="deleteProduct(${i})" class="btn btn-outline-danger">Delete</button></td>
    </tr>`;
    }
    document.getElementById("tableBody").innerHTML = table;
}