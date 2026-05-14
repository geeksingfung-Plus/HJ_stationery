const products = [
  {
    name: "2B铅笔设计",
    image: "assets/products/铅笔.png",
    sections: [
      {
        title: "原木三角笔身设计",
        text: "采用原木三角笔身设计，直径7mm符合人体工学，精选东北椴木材质，保留天然木纹肌理，表面环保清漆涂层防污，适配市面上95%的卷笔刀型号。"
      },
      {
        title: "大桥LOGO设计",
        text: "笔身中段印刷花江峡谷大桥LOGO，位置偏离中心0.5mm以避免握笔遮挡，符合文创产品视觉展示规范。"
      }
    ]
  },
  {
    name: "中性笔设计",
    image: "assets/products/中性笔-逆时针90.jpg",
    sections: [
      {
        title: "浅蓝色圆柱笔身设计",
        text: "采用直径10mm标准圆柱笔身，轻量化PC材质打造，重量精确控制在14.5g，平衡书写疲劳感，浅蓝色笔身适配多数笔袋收纳规格。"
      },
      {
        title: "白色大桥LOGO设计",
        text: "笔身中段采用竖向印刷花江峡谷大桥LOGO，经测试可承受5000次摩擦不褪色，符合文具耐用性标准。"
      }
    ]
  },
  {
    name: "直尺设计",
    image: "assets/products/尺子.jpg",
    sections: [
      {
        title: "标准刻度设计",
        text: "采用15cm标准直尺规格，刻度精度达0.5mm，边缘经倒角处理防刮手，透明PS材质确保测量清晰度，符合GB/T 22142-2008文具标准。"
      },
      {
        title: "尺身印刷大桥风光",
        text: "尺身背面采用全景式印刷花江峡谷大桥风光图案，包含主桥、峡谷及云雾元素，尺寸120×15mm，色彩饱和度达90%以上，确保图案清晰持久。"
      }
    ]
  },
  {
    name: "橡皮擦设计",
    image: "assets/products/橡皮擦1.jpg",
    gallery: ["assets/products/橡皮擦1.jpg", "assets/products/橡皮擦2.jpg"],
    sections: [
      {
        title: "长方体标准造型",
        text: "采用34×24×11mm长方体标准尺寸，TPR材质确保擦除干净不损伤纸张，硬度控制在邵氏A65度，符合高考文具使用要求。"
      },
      {
        title: "腰封设计",
        text: "采用可移除式腰封设计，印有花江峡谷大桥全景风景图案，采用环保水性油墨印刷。"
      }
    ]
  },
  {
    name: "笔袋设计",
    image: "assets/products/笔袋1-产品效果图.jpg",
    gallery: [
      "assets/products/笔袋1-产品效果图.jpg",
      "assets/products/笔袋1-平面设计稿.jpg",
      "assets/products/笔袋2-产品效果图.jpg",
      "assets/products/笔袋2-平面设计稿.jpg",
      "assets/products/笔袋3-产品效果图.jpg",
      "assets/products/笔袋3-平面设计稿.jpg",
      "assets/products/笔袋4-产品效果图.jpg",
      "assets/products/笔袋4-平面设计稿.jpg"
    ],
    sections: [
      {
        title: "外形设计",
        text: "采用标准长方体正常款式设计，尺寸为20 × 6× 10 cm，适配标准15 cm 直尺收纳，边缘圆角处理防刮伤。"
      },
      {
        title: "收纳功能设计",
        text: "主袋采用单拉链设计，内部为整体收纳空间，确保文具取用便捷，侧面设置侧袋，可存放橡皮、准考证等小物件。"
      },
      {
        title: "视觉设计",
        text: "主体采用浅蓝色设计，正面中央印刷花江峡谷大桥LOGO，背面印刷鼓励标语。"
      }
    ]
  }
];

const deck = document.querySelector(".deck");
const productSlides = document.querySelector("#productSlides");
const productOverview = document.querySelector("#productOverview");
const indicator = document.querySelector(".page-indicator");
const dotsWrap = document.querySelector(".dots");

function renderProducts() {
  productOverview.innerHTML = products
    .map(
      (product, index) => `
        <a class="overview-card" href="#product-${index + 1}">
          <div class="overview-thumb" role="img" aria-label="${product.name}" style="background-image: url('${product.image}')"></div>
          <span>${index + 1}. ${product.name}</span>
        </a>
      `,
    )
    .join("");

  productSlides.innerHTML = products
    .map((product, index) => {
      const gallery = product.gallery || [product.image];
      const galleryMarkup = gallery
        .map(
          (image, imageIndex) => `
            <button class="gallery-thumb${imageIndex === 0 ? " active" : ""}" type="button" aria-label="查看${product.name}图 ${imageIndex + 1}" data-image="${image}" style="background-image: url('${image}')"></button>
          `,
        )
        .join("");

      return `
        <section class="slide product-slide" id="product-${index + 1}">
          <div class="slide-content product-layout">
            <div class="visual-frame">
              <div class="visual-image" role="img" aria-label="${product.name}" data-full-image="${product.image}" style="background-image: url('${product.image}')"></div>
              ${gallery.length > 1 ? `<div class="gallery-strip">${galleryMarkup}</div>` : ""}
            </div>
            <div class="product-copy">
              <span class="product-number">${String(index + 1).padStart(2, "0")} / ${products.length}</span>
              <h2>${product.name}</h2>
              <div class="product-sections">
                ${product.sections.map((section) => `
                  <section>
                    <h3>${section.title}</h3>
                    <p>${section.text}</p>
                  </section>
                `).join("")}
              </div>
              <div class="product-actions">
                <a class="back-to-overview" href="#slide-overview">返回目录</a>
              </div>
            </div>
          </div>
        </section>
      `;
    })
    .join("");
}

renderProducts();

document.addEventListener("contextmenu", (event) => {
  if (event.target.closest("img, .cover-image, .overview-thumb, .visual-image, .lightbox-image, .gallery-thumb")) {
    event.preventDefault();
  }
});

document.addEventListener("dragstart", (event) => {
  if (event.target.closest("img, .cover-image, .overview-thumb, .visual-image, .lightbox-image, .gallery-thumb")) {
    event.preventDefault();
  }
});

document.querySelectorAll(".gallery-thumb").forEach((thumb) => {
  thumb.addEventListener("click", () => {
    const frame = thumb.closest(".visual-frame");
    const image = frame.querySelector(".visual-image");
    image.style.backgroundImage = `url("${thumb.dataset.image}")`;
    image.dataset.fullImage = thumb.dataset.image;
    frame.querySelectorAll(".gallery-thumb").forEach((item) => item.classList.toggle("active", item === thumb));
  });
});

const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = `
  <button class="lightbox-close" type="button" aria-label="关闭大图">×</button>
  <button class="lightbox-nav lightbox-prev" type="button" aria-label="上一张">‹</button>
  <div class="lightbox-image" role="img" aria-label=""></div>
  <button class="lightbox-nav lightbox-next" type="button" aria-label="下一张">›</button>
  <span class="lightbox-count" aria-live="polite"></span>
`;
document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxClose = lightbox.querySelector(".lightbox-close");
const lightboxPrev = lightbox.querySelector(".lightbox-prev");
const lightboxNext = lightbox.querySelector(".lightbox-next");
const lightboxCount = lightbox.querySelector(".lightbox-count");
let lightboxGallery = [];
let lightboxIndex = 0;

function updateLightboxImage() {
  const image = lightboxGallery[lightboxIndex];
  lightboxImage.style.backgroundImage = `url("${image}")`;
  lightboxCount.textContent = `${lightboxIndex + 1} / ${lightboxGallery.length}`;
}

function updateLightboxControls() {
  const hasMultiple = lightboxGallery.length > 1;
  lightboxPrev.classList.toggle("is-visible", hasMultiple);
  lightboxNext.classList.toggle("is-visible", hasMultiple);
  lightboxCount.classList.toggle("is-visible", hasMultiple);
}

function stepLightbox(direction) {
  if (lightboxGallery.length < 2) {
    return;
  }
  lightboxIndex = (lightboxIndex + direction + lightboxGallery.length) % lightboxGallery.length;
  updateLightboxImage();
}

document.querySelectorAll(".visual-image").forEach((image) => {
  image.addEventListener("click", () => {
    const frame = image.closest(".visual-frame");
    const gallery = Array.from(frame.querySelectorAll(".gallery-thumb")).map((thumb) => thumb.dataset.image);
    lightboxGallery = gallery.length > 0 ? gallery : [image.dataset.fullImage];
    lightboxIndex = Math.max(0, lightboxGallery.indexOf(image.dataset.fullImage));
    updateLightboxImage();
    updateLightboxControls();
    lightboxImage.setAttribute("aria-label", image.getAttribute("aria-label"));
    lightbox.classList.add("is-open");
  });
});

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightboxImage.style.removeProperty("background-image");
  lightboxImage.setAttribute("aria-label", "");
  lightboxGallery = [];
  lightboxIndex = 0;
  updateLightboxControls();
}

lightboxClose.addEventListener("click", closeLightbox);
lightboxPrev.addEventListener("click", (event) => {
  event.stopPropagation();
  stepLightbox(-1);
});
lightboxNext.addEventListener("click", (event) => {
  event.stopPropagation();
  stepLightbox(1);
});
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

const slides = Array.from(document.querySelectorAll(".slide"));
let currentIndex = 0;

slides.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `跳转到第 ${index + 1} 页`);
  dot.addEventListener("click", () => goToSlide(index));
  dotsWrap.appendChild(dot);
});

const dots = Array.from(document.querySelectorAll(".dot"));

function updateIndicator(index) {
  currentIndex = index;
  indicator.textContent = `${index + 1} / ${slides.length}`;
  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === index);
  });
}

function goToSlide(index) {
  const safeIndex = Math.max(0, Math.min(slides.length - 1, index));
  slides[safeIndex].scrollIntoView({ behavior: "smooth", block: "start" });
  updateIndicator(safeIndex);
}

document.querySelector('[data-action="prev"]').addEventListener("click", () => {
  goToSlide(currentIndex - 1);
});

document.querySelector('[data-action="next"]').addEventListener("click", () => {
  goToSlide(currentIndex + 1);
});

document.addEventListener("keydown", (event) => {
  if (lightbox.classList.contains("is-open")) {
    if (event.key === "Escape") {
      closeLightbox();
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepLightbox(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepLightbox(1);
    }
    return;
  }

  if (["ArrowDown", "PageDown", "ArrowRight", " "].includes(event.key)) {
    event.preventDefault();
    goToSlide(currentIndex + 1);
  }

  if (["ArrowUp", "PageUp", "ArrowLeft"].includes(event.key)) {
    event.preventDefault();
    goToSlide(currentIndex - 1);
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visible) {
      updateIndicator(slides.indexOf(visible.target));
    }
  },
  {
    root: deck,
    threshold: [0.55],
  },
);

slides.forEach((slide) => observer.observe(slide));
updateIndicator(0);
