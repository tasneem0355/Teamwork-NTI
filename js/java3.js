// بيانات منتجات Totobag
let productsTotobag = [
  {
    id: 17,
    title: "Fabric Sleeves",
    price: "399EGP",
    imgUrl:
      "https://coveryofficial.com/wp-content/uploads/2025/08/we-are-the-perfect-mix-sleeve-mockup-2.jpg.webp",
  },
  {
    id: 18,
    title: "Fabric Sleeves",
    price: "320EGP",
    imgUrl:
      "https://coveryofficial.com/wp-content/uploads/2024/09/above-the-clouds2-mockup-1-560x560.jpg",
  },
  {
    id: 19,
    title: "Fabric Sleeves",
    price: "350EGP",
    imgUrl:
      "https://coveryofficial.com/wp-content/uploads/2024/09/weird-vibes2-mockup-560x560.jpg",
  },
  {
    id: 20,
    title: "Fabric Sleeves",
    price: "399EGP",
    imgUrl:
      "https://coveryofficial.com/wp-content/uploads/2025/08/feel-the-flow-2.jpg.webp",
  },
  {
    id: 21,
    title: "Fabric Sleeves",
    price: "299EGP",
    imgUrl:
      "https://coveryofficial.com/wp-content/uploads/2023/10/Collage-art2-560x560.jpg",
  },
  {
    id: 22,
    title: "Fabric Sleeves",
    price: "300EGP",
    imgUrl:
      "https://coveryofficial.com/wp-content/uploads/2023/10/wanderlust2-scaled-450x450.jpg",
  },
  {
    id: 23,
    title: "Fabric Sleeves",
    price: "409EGP",
    imgUrl:
      "https://coveryofficial.com/wp-content/uploads/2023/02/Summer-doodles-2-367x367.jpg.webp",
  },
  {
    id: 24,
    title: "Fabric Sleeves",
    price: "350EGP",
    imgUrl:
      "https://coveryofficial.com/wp-content/uploads/2023/10/wanderlust2-367x367.jpg.webp",
  },
];

let currentIndexTotobag = 0;
const itemsPerPageTotobag = 4;
let allProductsTotobag = document.querySelector(
  ".totobag-section .totobag-products"
);

function drawItemsTotobag() {
  let displayedProducts = productsTotobag.slice(
    currentIndexTotobag,
    currentIndexTotobag + itemsPerPageTotobag
  );

  let drawproductsTotobag = displayedProducts.map((item) => {
    return `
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
                <button 
                id="dd-to-cart"
                  class="add-to-cart"
                  data-bs-toggle="popover"
                  data-bs-trigger="focus"
                  data-bs-placement="top">
                  Add To Cart
                </button>
                <i class="far fa-heart totobag-fav"></i>
            </div>
          </div>
        `;
  });

  allProductsTotobag.innerHTML = drawproductsTotobag.join("");

  // تفعيل Popover
  const popoverTriggerList = document.querySelectorAll(
    '[data-bs-toggle="popover"]'
  );
  [...popoverTriggerList].map(
    (popoverTriggerEl) => new bootstrap.Popover(popoverTriggerEl)
  );

  // أنيميشن ظهور الكروت
  const items = document.querySelectorAll(".totobag-item");
  items.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add("show");
    }, index * 150);
  });

  // تفعيل القلوب بعد إعادة الرسم
  document.querySelectorAll(".totobag-fav").forEach((fav) => {
    fav.addEventListener("click", () => {
      fav.classList.toggle("active");
      fav.classList.toggle("fas");
      fav.classList.toggle("far");
    });
  });
}

drawItemsTotobag();


// أزرار التنقل
document.querySelector(".totobag-next").addEventListener("click", () => {
  currentIndexTotobag += itemsPerPageTotobag;
  if (currentIndexTotobag >= productsTotobag.length) currentIndexTotobag = 0;
  drawItemsTotobag();
});

document.querySelector(".totobag-prev").addEventListener("click", () => {
  currentIndexTotobag -= itemsPerPageTotobag;
  if (currentIndexTotobag < 0)
    currentIndexTotobag = productsTotobag.length - itemsPerPageTotobag;
  drawItemsTotobag();
});
// ملاحظة: تم توحيد منطق إضافة للسلة في js/java.js عبر مستمع واحد على document.
// لا نحتاج مستمعًا إضافيًا هنا حتى لا يحدث تضارب أو تكرار إضافة.

