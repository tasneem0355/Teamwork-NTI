
function goToDetails(id){
  window.location.href = `productItem.html?id=${id}`;
}

drawItemsBags()
const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");
  const product = productsBag.find(p => p.id == productId);
   document.getElementById("product-details").innerHTML = `
            <div class="products-item col-6 col-md-3 col-lg-3">
                    <img src="${item.imgUrl}" alt="" width="200px" height="200px">
                    <div class="products-item-desc">
                        <h3> ${item.title} </h3>
                        <h3> ${item.price}</h3>
                    </div>
                    <div class="starI">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="far fa-star"></i>
                    </div>
                    <div class="products-item-action">
                        <button class="add-to-cart" onClick="addToCart(${item.id})">Add To Cart</button>
                        <i id="favBtn" onClick="addToFav(${item.id})" class="far fa-heart fav"></i>
                    </div>
                </div>
   
   `