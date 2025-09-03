

    // بيانات المنتجات
    let productsBag = [
      {id:1,title:"Fabric Sleeves",price:"399EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2025/08/we-are-the-perfect-mix-sleeve-mockup-2.jpg.webp"},
      {id:2,title:"Fabric Sleeves",price:"320EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2024/09/above-the-clouds2-mockup-1-560x560.jpg"},
      {id:3,title:"Fabric Sleeves",price:"350EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2024/09/weird-vibes2-mockup-560x560.jpg"},
      {id:4,title:"Fabric Sleeves",price:"399EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2025/08/feel-the-flow-2.jpg.webp"},
      {id:5,title:"Fabric Sleeves",price:"299EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/10/Collage-art2-560x560.jpg"},
      {id:6,title:"Fabric Sleeves",price:"300EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/10/wanderlust2-scaled-450x450.jpg"},
      {id:7,title:"Fabric Sleeves",price:"409EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/02/Summer-doodles-2-367x367.jpg.webp"},
      {id:8,title:"Fabric Sleeves",price:"350EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/10/wanderlust2-367x367.jpg.webp"}
    ];

    let currentIndex = 0;
    const itemsPerPage = 4;
    let allProductsBag = document.querySelector(".section5 .products");

    function drawItemsBags() {
      let displayedProducts = productsBag.slice(currentIndex, currentIndex + itemsPerPage);

      let drawproductsBag = displayedProducts.map((item) => {
        return `
          <div class="products-item">
            <img src="${item.imgUrl}" alt="">
            <div class="products-item-desc">
                <h3 class="product-title">${item.title}</h3>
                <h3 class="product-price">${item.price}</h3>
            </div>
            <div class="starI">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="far fa-star"></i>
            </div>
            <div class="products-item-action">
                <button 
                id="dd-to-cart"
                  class="add-to-cart"
                  data-bs-toggle="popover"
                  data-bs-trigger="focus"
                  data-bs-placement="top">
                  Add To Cart
                </button>
                <i class="far fa-heart fav"></i>
            </div>
          </div>
        `;
      });

      allProductsBag.innerHTML = drawproductsBag.join("");

      // ✅ تفعيل Popover بعد رسم العناصر
      const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
      [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));

      // ✅ إضافة أنيميشن تدريجي لكل كارت
      const items = document.querySelectorAll(".products-item");
      items.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add("show");
        }, index * 150);
      });

      // ✅ تفعيل القلوب بعد إعادة رسم المنتجات
      document.querySelectorAll(".fav").forEach(fav => {
        fav.addEventListener("click", () => {
          fav.classList.toggle("active");
          fav.classList.toggle("fas");
          fav.classList.toggle("far");
        });
      });
    }

    drawItemsBags();

    document.querySelector(".next-btn").addEventListener("click", () => {
      currentIndex += itemsPerPage;
      if (currentIndex >= productsBag.length) {
        currentIndex = 0;
      }
      drawItemsBags();
    });

    document.querySelector(".prev-btn").addEventListener("click", () => {
      currentIndex -= itemsPerPage;
      if (currentIndex < 0) {
        currentIndex = productsBag.length - itemsPerPage;
      }
      drawItemsBags();
    });



// // // 
////////////////////End Fav//////////////////////////////////////////////////////
/////////////////////End products page//////////////////////////////////

// let num = document.querySelector(".num");
// let cartProductsDiv = document.querySelector(".cart-products .cartC");
// let addBtn= document.querySelectorAll("#dd-to-cart");
// addBtn.addEventListener("click",Add);
// let addedItem = []
// function Add(id) {
//     if (localStorage.getItem("firstname")) {
//         let chosenItem = productsBag.find((item) => item.id === id);
//         if (addedItem.some(item => item.id === id)) {
//             updateCartItem(id, 1);
//         } else {
//             chosenItem.count = 1;
//             addedItem = [...addedItem, chosenItem];
//             cartProductsDiv.innerHTML += `
//             <div class="d-flex align-items-center mb-3 itemCartChose" id="item-${id}">
//                 <img src="${chosenItem.imgUrl}" class="rounded me-3" alt="Product Image">
//                 <div>
//                     <h6 class="mb-0">${chosenItem.title}</h6>
//                     <p class="text-muted mb-0">${chosenItem.price} ${chosenItem.count}</p>
                   
//                 </div>
//               </div>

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

// function updateCartCount() {
//     let productsLength = document.querySelectorAll(".cart-products .cartC .itemCartChose").length;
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
//   }


// ////////////////////////////////////////////////////////////////////////////

// تفعيل إضافة المنتج للسلة وعرضها
let cartProductsDiv = document.querySelector(".cart-products .cartC");
let shoppingCartIcon = document.getElementById("shopping-cart");
let cartProducts = document.querySelector(".cart-products");
let cartCountBadge = document.querySelector(".num");

function renderCart()
{
  let cartItems = JSON.parse(localStorage.getItem("productsInCart") || "[]");
  // Update badge
  if (cartCountBadge) {
    cartCountBadge.textContent = cartItems.length;
    cartCountBadge.style.display = cartItems.length > 0 ? "inline-block" : "none";
  }
  if (cartItems.length === 0) {
    cartProductsDiv.innerHTML = "<p class='text-center text-muted'>السلة فارغة</p>";
  } else {
    cartProductsDiv.innerHTML = cartItems.map((item, index) => `
      <div class="d-flex align-items-center justify-content-between mb-2">
        <div class="d-flex align-items-center">
          <img src="${item.imgUrl}" width="50" height="50" class="rounded me-2" alt="Product">
          <div>
            <h6 class="mb-0">${item.title}</h6>
            <small class="text-muted">${item.price}</small>
          </div>
        </div>
        <button type="button" class="btn btn-sm btn-outline-danger remove-from-cart" data-index="${index}">&times;</button>
      </div>
    `).join("");
  }
}

// إضافة المنتج للسلة عند الضغط على زر Add To Cart
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("add-to-cart")) {
    let productCard = e.target.closest(".products-item, .travel-item, .totobag-item");
    if (!productCard) return;

    let titleEl = productCard.querySelector(".product-title, .travel-title, .totobag-title");
    let priceEl = productCard.querySelector(".product-price, .travel-price, .totobag-price");
    let imgEl = productCard.querySelector("img");
    if (!titleEl || !priceEl || !imgEl) return;

    let title = titleEl.innerText;
    let price = priceEl.innerText;
    let imgUrl = imgEl.src;

    let cartItems = JSON.parse(localStorage.getItem("productsInCart") || "[]");
    let exists = cartItems.some(item => item.title === title && item.price === price && item.imgUrl === imgUrl);
    if (!exists) {
      cartItems.push({ title, price, imgUrl });
      localStorage.setItem("productsInCart", JSON.stringify(cartItems));
    } else {
      alert("هذا المنتج مضاف إلى السلة بالفعل.");
    }

    renderCart();
    cartProducts.style.display = "block";
  }
});

// عند الضغط على أيقونة السلة، اعرض المنتجات
shoppingCartIcon.addEventListener("click", function() {
  renderCart();
  cartProducts.style.display = cartProducts.style.display === "block" ? "none" : "block";
});

// Initialize badge count on load
renderCart();

// إزالة عنصر من السلة عبر تفويض الأحداث
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("remove-from-cart")) {
    let index = Number(e.target.getAttribute("data-index"));
    let cartItems = JSON.parse(localStorage.getItem("productsInCart") || "[]");
    if (!Number.isNaN(index) && index >= 0 && index < cartItems.length) {
      cartItems.splice(index, 1);
      localStorage.setItem("productsInCart", JSON.stringify(cartItems));
      renderCart();
      cartProducts.style.display = "block";
    }
  }
});
