


let travelBag = [
  {id:9,title:"Beach Escape",price:"399EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2025/08/we-are-the-perfect-mix-sleeve-mockup-2.jpg.webp"},
  {id:10,title:"Mountain Adventure",price:"320EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2024/09/above-the-clouds2-mockup-1-560x560.jpg"},
  {id:11,title:"City Tour",price:"350EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2024/09/weird-vibes2-mockup-560x560.jpg"},
  {id:12,title:"Desert Safari",price:"399EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2025/08/feel-the-flow-2.jpg.webp"},
  {id:13,title:"Cruise Trip",price:"299EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/10/Collage-art2-560x560.jpg"},
  {id:14,title:"Jungle Trek",price:"300EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/10/wanderlust2-scaled-450x450.jpg"},
  {id:15,title:"Island Getaway",price:"409EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/02/Summer-doodles-2-367x367.jpg.webp"},
  {id:16,title:"Cultural Tour",price:"350EGP",imgUrl:"https://coveryofficial.com/wp-content/uploads/2023/10/wanderlust2-367x367.jpg.webp"}
];

let travelIndex = 0;
let travelItemsPerPage = getTravelItemsPerPage();
const allTravelItems = document.querySelector(".travel-items");

function getTravelItemsPerPage() {
  if(window.innerWidth >=1200) return 4;
  else if(window.innerWidth >=768) return 3;
  else return 2;
}

function drawTravelItems(){
  travelItemsPerPage = getTravelItemsPerPage();
  let displayedTravel = travelBag.slice(travelIndex, travelIndex + travelItemsPerPage);

  let travelHtml = displayedTravel.map(item=>{
    return `
      <div class="travel-item" data-img="${item.imgUrl}">
        <img src="${item.imgUrl}" alt="">
        <div class="travel-item-desc">
          <h3 class="travel-title">${item.title}</h3>
          <h3 class="travel-price">${item.price}</h3>
        </div>
        <div class="travel-star">
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="fas fa-star"></i>
          <i class="far fa-star"></i>
        </div>
        <div class="travel-item-action">
          <button 
                id="dd-to-cart"
                  class="add-to-cart"
                  data-bs-toggle="popover"
                  data-bs-trigger="focus"
                  data-bs-placement="top">
                  Add To Cart
                </button>
          <i class="far fa-heart travel-fav"></i>
        </div>
      </div>
    `;
  });

  allTravelItems.innerHTML = travelHtml.join("");

  const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
  [...popoverTriggerList].map(el => new bootstrap.Popover(el));

  const items = document.querySelectorAll(".travel-item");
  items.forEach((item, index)=>{
    setTimeout(()=> item.classList.add("show"), index*150);

    item.addEventListener("click", (e)=>{
      if(e.target.classList.contains('travel-fav') || e.target.classList.contains('travel-add')) return;



      const mainImage = document.getElementById("travelMainImage");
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
        clone.style.transform = "rotate(720deg)";
        clone.style.opacity = "0.9";
      }, 50);

      setTimeout(() => {
        mainImage.src = item.dataset.img;
        document.body.removeChild(clone);
      }, 850);
    });
  });



     // ✅ تفعيل القلوب بعد إعادة رسم المنتجات
  document.querySelectorAll(".travel-fav").forEach(fav => {
    fav.addEventListener("click", () => {
      fav.classList.toggle("active");
      fav.classList.toggle("fas");
      fav.classList.toggle("far");
    });
  });

}

drawTravelItems();



document.querySelector(".travel-next").addEventListener("click", () => {
  travelIndex += travelItemsPerPage;
  if (travelIndex >= travelBag.length) travelIndex = 0;
  drawTravelItems();
});

document.querySelector(".travel-prev").addEventListener("click", () => {
  travelIndex -= travelItemsPerPage;
  if (travelIndex < 0) travelIndex = travelBag.length - travelItemsPerPage;
  drawTravelItems();
});

window.addEventListener("resize", () => {
  travelIndex = 0;
  drawTravelItems();
});


// Show Details
document.getElementById("travelShowBtn").addEventListener("click", () => {
  const travelText = document.getElementById("travelText");
  travelText.classList.add("fade-out");
  setTimeout(() => {
    travelText.innerHTML = `
      <h2>New Travel Details</h2>
      <p>
        Discover even more amazing travel experiences! Each package is designed to make your trip unforgettable.
      </p>
    `;
    travelText.classList.remove("fade-out");
    travelText.classList.add("fade-in");
  }, 400);
});




  // عناصر الـ div الموحد
const mainImage = document.getElementById("travelMainImage");
const detailsText = document.getElementById("travelText");
const showBtn = document.getElementById("travelShowBtn");

/**
 * دالة لتحديث الصورة والنص والزر
 * @param {string} imgUrl - رابط الصورة
 * @param {string} title - عنوان النص
 * @param {string} desc - وصف النص
 * @param {string} btnText - نص الزر
 */
function updateTravelDetails(imgUrl, title, desc, btnText) {
  // تحديث الصورة
  mainImage.src = imgUrl;

  // تحديث النص مع تأثير fade
  detailsText.classList.add("fade-out");
  setTimeout(() => {
    detailsText.innerHTML = `
      <h2>${title}</h2>
      <p>${desc}</p>
    `;
    detailsText.classList.remove("fade-out");
    detailsText.classList.add("fade-in");
  }, 400);

  // تحديث نص الزر
  showBtn.innerText = btnText;
}

