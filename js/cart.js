let cartItems=JSON.parse(localStorage.getItem("productsInCart" || []));
    let container = document.querySelector(".totobag-section .totobag-products");
if (cartItems.length >0){
    container.innerHTML =cartItems.map(item=>`
        <div class="totobag-item">
            <img src="${item.imgUrl}" alt="">
            <div class="totobag-desc">
                <h3 class="totobag-title">${item.title}</h3>
                <h3 class="totobag-price">${item.price}</h3>
            </div>
            <div class="totobag-stars">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="far fa-star"></i>
            </div>
            <div class="totobag-actions">
                <button id="dd-to-cart"
                  class="totobag-add"
                  data-bs-toggle="popover"
                  data-bs-trigger="focus"
                  data-bs-placement="top"
                  data-bs-content="تمت الإضافة لعربة التسوق">
                  Add To Cart
                </button>
                <i class="far fa-heart totobag-fav"></i>
            </div>
          </div>
        
        `).join("")
}else{
    container.innerHTML=`no have A products`
}