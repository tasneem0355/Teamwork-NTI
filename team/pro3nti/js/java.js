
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
let itemsPerPage = getItemsPerPage();
const allProductsBag = document.querySelector(".section5 .products");

function getItemsPerPage() {
  if(window.innerWidth >=1200) return 4;
  else if(window.innerWidth >=768) return 3;
  else return 2;
}

function drawItemsBags(){
  itemsPerPage = getItemsPerPage();
  let displayedProducts = productsBag.slice(currentIndex, currentIndex + itemsPerPage);

  let drawproductsBag = displayedProducts.map(item=>{
    return `
      <div class="products-item" data-img="${item.imgUrl}">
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
          <button class="add-to-cart" data-bs-toggle="popover" data-bs-trigger="focus" data-bs-placement="top" data-bs-content="تمت الإضافة لعربة التسوق">Add To Cart</button>
          <i class="far fa-heart fav"></i>
        </div>
      </div>
    `;
  });

  allProductsBag.innerHTML = drawproductsBag.join("");

  const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
  [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl));

  const items = document.querySelectorAll(".products-item");
  items.forEach((item, index)=>{
    setTimeout(()=> item.classList.add("show"), index*150);

    item.addEventListener("click", (e)=>{
      if(e.target.classList.contains('fav') || e.target.classList.contains('add-to-cart')) return;

      const mainImage = document.getElementById("mainImage");
      const clone = item.querySelector("img").cloneNode(true);
      const rect = item.querySelector("img").getBoundingClientRect();
      clone.style.position = "absolute";
      clone.style.top = rect.top + "px";
      clone.style.left = rect.left + "px";
      clone.style.width = rect.width + "px";
      clone.style.height = rect.height + "px";
      clone.style.zIndex = 1000;
      clone.style.borderRadius = "8px";
      clone.style.transition = "all 0.8s ease, transform 0.8s ease";
      document.body.appendChild(clone);

      const mainRect = mainImage.getBoundingClientRect();
      setTimeout(()=>{
        clone.style.top = mainRect.top + "px";
        clone.style.left =
        clone.style.left = mainRect.left + "px";
        clone.style.width = mainRect.width + "px";
        clone.style.height = mainRect.height + "px";
        clone.style.transform = "rotate(360deg)";
        clone.style.opacity = "0.9";
      }, 50);

      setTimeout(() => {
        mainImage.src = item.dataset.img;
        document.body.removeChild(clone);
      }, 850);
    });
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
  if (currentIndex >= productsBag.length) currentIndex = 0;
  drawItemsBags();
});

document.querySelector(".prev-btn").addEventListener("click", () => {
  currentIndex -= itemsPerPage;
  if (currentIndex < 0) currentIndex = productsBag.length - itemsPerPage;
  drawItemsBags();
});

window.addEventListener("resize", () => {
  currentIndex = 0;
  drawItemsBags();
});

// 🔹 Show Details
document.getElementById("showBtn").addEventListener("click", () => {
  const textContent = document.getElementById("textContent");
  textContent.classList.add("fade-out");
  setTimeout(() => {
    textContent.innerHTML = `
      <h2>New Product Details</h2>
      <p>
        Here are more amazing details about our products! You will love the quality and design we offer.
      </p>
    `;
    textContent.classList.remove("fade-out");
    textContent.classList.add("fade-in");
  }, 400);
});