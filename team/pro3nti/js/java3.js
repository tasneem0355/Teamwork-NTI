
let totobagProducts = [
  {id:1,title:"Fabric Sleeves",price:"399EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2025/08/we-are-the-perfect-mix-sleeve-mockup-2.jpg.webp"},
  {id:2,title:"Fabric Sleeves",price:"320EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2024/09/above-the-clouds2-mockup-1-560x560.jpg"},
  {id:3,title:"Fabric Sleeves",price:"350EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2024/09/weird-vibes2-mockup-560x560.jpg"},
  {id:4,title:"Fabric Sleeves",price:"399EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2025/08/feel-the-flow-2.jpg.webp"},
  {id:5,title:"Fabric Sleeves",price:"299EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/10/Collage-art2-560x560.jpg"},
  {id:6,title:"Fabric Sleeves",price:"300EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/10/wanderlust2-scaled-450x450.jpg"},
  {id:7,title:"Fabric Sleeves",price:"409EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/02/Summer-doodles-2-367x367.jpg.webp"},
  {id:8,title:"Fabric Sleeves",price:"350EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/10/wanderlust2-367x367.jpg.webp"}
];

let totobagIndex = 0;
let totobagPerPage = getTotobagPerPage();
const allTotobag = document.querySelector(".totobag-items");

function getTotobagPerPage() {
  if(window.innerWidth >=1200) return 4;
  else if(window.innerWidth >=768) return 3;
  else return 2;
}

function drawTotobagItems(){
  totobagPerPage = getTotobagPerPage();
  let displayItems = totobagProducts.slice(totobagIndex, totobagIndex + totobagPerPage);

  let htmlItems = displayItems.map(item=>{
    return `
      <div class="totobag-item" data-img="${item.imgUrl}">
        <img src="${item.imgUrl}" alt="">
        <div class="totobag-item-desc">
          <h3 class="totobag-title">${item.title}</h3>
          <h3 class="totobag-price">${item.price}</h3>
        </div>
        <div class="totobag-star">
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="far fa-star"></i>
        </div>
        <div class="totobag-item-action">
          <button class="totobag-add" data-bs-toggle="popover" data-bs-trigger="focus" data-bs-placement="top" data-bs-content="تمت الإضافة لعربة التسوق">Add To Cart</button>
          <i class="far fa-heart totobag-fav"></i>
        </div>
      </div>
    `;
  });

  allTotobag.innerHTML = htmlItems.join("");

  const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
  [...popoverTriggerList].map(el => new bootstrap.Popover(el));

  const items = document.querySelectorAll(".totobag-item");
  items.forEach((item, index)=>{
    setTimeout(()=> item.classList.add("show"), index*150);

    item.addEventListener("click", (e)=>{
      if(e.target.classList.contains('totobag-fav') || e.target.classList.contains('totobag-add')) return;

      const mainImage = document.getElementById("totobagMainImage");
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

  document.querySelectorAll(".totobag-fav").forEach(fav => {
    fav.addEventListener("click", () => {
      fav.classList.toggle("active");
      fav.classList.toggle("fas");
      fav.classList.toggle("far");
    });
  });
}

drawTotobagItems();

document.querySelector(".totobag-next").addEventListener("click", () => {
  totobagIndex += totobagPerPage;
  if (totobagIndex >= totobagProducts.length) totobagIndex = 0;
  drawTotobagItems();
});

document.querySelector(".totobag-prev").addEventListener("click", () => {
  totobagIndex -= totobagPerPage;
  if (totobagIndex < 0) totobagIndex = totobagProducts.length - totobagPerPage;
  drawTotobagItems();
});

window.addEventListener("resize", () => {
  totobagIndex = 0;
  drawTotobagItems();
});

// Show Details
document.getElementById("totobagShowBtn").addEventListener("click", () => {
  const totobagText = document.getElementById("totobagText");
  totobagText.classList.add("fade-out");
  setTimeout(() => {
    totobagText.innerHTML = `
      <h2>New Product Details</h2>
      <p>
        Here are more amazing details about our Totobag products! You will love the quality and design we offer.
      </p>
    `;
    totobagText.classList.remove("fade-out");
    totobagText.classList.add("fade-in");
  }, 400);
});