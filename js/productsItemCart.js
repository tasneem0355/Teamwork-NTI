
// let num = document.querySelector(".num")
// let cartProductsDiv = document.querySelector(".cart-products")
// let addBtn= document.querySelectorAll("#dd-to-cart")
// let addedItem = []
// function Add(id) {
//     if (localStorage.getItem("firstname")) {
//         let chosenItem = products.find((item) => item.id === id);
//         if (addedItem.some(item => item.id === id)) {
//             updateCartItem(id, 1);
//         } else {
//             chosenItem.count = 1;
//             addedItem = [...addedItem, chosenItem];
//             cartProductsDiv.innerHTML += `
//                  <div class="d-flex align-items-center mb-3 cartItem" id="item-${id}">
//                 <img src="${chosenItem.imgUrl}" class="rounded me-3" alt="Product Image">
//                 <div>
//                     <h6 class="mb-0">${chosenItem.title}</h6>
//                     <p class="text-muted mb-0">${chosenItem.price}</p>
//                     <span id="count-${id}">${chosenItem.count}</span>
//                 </div>
//             </div>

//             `;
//         }
//         localStorage.setItem("productsInCart", JSON.stringify(addedItem));
//         updateCartCount();
//     } else {
//         setTimeout(() => {
//             window.location = "log&register.html";
//         }, 1000);
//     }
// }


// function updateCartItem(id, change) {
//     let item = addedItem.find(item => item.id === id);
//     item.count += change;
//     if (item.count <= 0) {
//         removeCartItem(id);
//     } else {
//         document.getElementById(`count-${id}`).innerText = item.count;
//     }
//     localStorage.setItem("productsInCart", JSON.stringify(addedItem));
//     updateCartCount();
// }


// function removeCartItem(id) {
//     addedItem = addedItem.filter(item => item.id !== id);
//     document.getElementById(`item-${id}`).remove();
//     updateCartCount();
// }

// function updateCartCount() {
//     let productsLength = document.querySelectorAll(".cart-products .cartItem").length;
//     num.style.display = productsLength > 0 ? "block" : "none";
//     num.innerHTML = productsLength;
// }


// let shoppingCartIcon = document.querySelector("#shopping-cart")
// let cartProducts = document.querySelector(".cart-products")
// shoppingCartIcon.addEventListener("click", openCart)

// function openCart() {
//     if (cartProductsDiv.innerHTML != "") {
//         cartProducts.style.display = cartProducts.style.display == "block" ? "none" : "block";
//     }
// }



