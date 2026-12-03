const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const siteIntro = document.getElementById("siteIntro");

if (siteIntro) {
  const introHold = reducedMotionPreference.matches ? 420 : 3100;
  const introFade = reducedMotionPreference.matches ? 180 : 700;

  window.setTimeout(() => {
    siteIntro.classList.add("is-dismissing");

    window.setTimeout(() => {
      document.body.classList.remove("intro-active");
      siteIntro.classList.add("is-hidden");
    }, introFade);
  }, introHold);
} else {
  document.body.classList.remove("intro-active");
}

const photoItems = [
  {
    title: "Baptism Embrace",
    category: "faith",
    label: "Faith-Based",
    src: "faith-baptism-embrace.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "Two leaders comforting a man after baptism while the congregation watches"
  },
  {
    title: "Baptism Renewal",
    category: "faith",
    label: "Faith-Based",
    src: "faith-baptism-renewal.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A man being lifted from the baptism water with support from two leaders"
  },
  {
    title: "Baptism Reflection",
    category: "faith",
    label: "Faith-Based",
    src: "faith-baptism-reflection.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A man in baptism robes with water running from his face"
  },
  {
    title: "Baptism Stillness",
    category: "faith",
    label: "Faith-Based",
    src: "faith-baptism-stillness.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A man wrapped in a towel standing quietly after baptism"
  },
  {
    title: "Baptism Ascent",
    category: "faith",
    label: "Faith-Based",
    src: "faith-baptism-ascent.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A woman stepping out of the baptism water with support nearby"
  },
  {
    title: "Worship Room",
    category: "faith",
    label: "Faith-Based",
    src: "faith-wide-service.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A congregation standing during worship with musicians on stage"
  },
  {
    title: "Guitar Detail",
    category: "faith",
    label: "Faith-Based",
    src: "faith-guitar-detail.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A guitarist playing during a church service"
  },
  {
    title: "Raised Hands",
    category: "faith",
    label: "Faith-Based",
    src: "faith-worship-hands.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A worshipper raising hands during a church gathering"
  },
  {
    title: "Stage Guitarist",
    category: "faith",
    label: "Faith-Based",
    src: "faith-guitarist-stage.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A guitarist standing on a purple lit worship stage"
  },
  {
    title: "Purple Vocal",
    category: "faith",
    label: "Faith-Based",
    src: "faith-vocalist-purple.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A vocalist singing into a microphone under purple stage light"
  },
  {
    title: "Guitar Portrait",
    category: "faith",
    label: "Faith-Based",
    src: "faith-guitar-portrait.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A seated musician holding an acoustic guitar on stage"
  },
  {
    title: "Bass Line",
    category: "faith",
    label: "Faith-Based",
    src: "faith-bassist-purple.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A bass player performing under purple stage lighting"
  },
  {
    title: "Worship Lead",
    category: "faith",
    label: "Faith-Based",
    src: "faith-worship-leader-side.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A worship leader singing from the side of the stage"
  },
  {
    title: "Congregation Silhouette",
    category: "faith",
    label: "Faith-Based",
    src: "faith-wide-worship.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A worship service seen from the back of the congregation"
  },
  {
    title: "Drummer Focus",
    category: "faith",
    label: "Faith-Based",
    src: "faith-drummer.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A drummer seated at a kit during worship"
  },
  {
    title: "Screen And Crowd",
    category: "faith",
    label: "Faith-Based",
    src: "faith-congregation-screen.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A congregation facing a purple stage screen"
  },
  {
    title: "Congregation Row",
    category: "faith",
    label: "Faith-Based",
    src: "faith-congregation-row.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A row of worshippers standing during a service"
  },
  {
    title: "Preacher In Red",
    category: "faith",
    label: "Faith-Based",
    src: "faith-preacher-red.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A speaker in a red suit preaching behind a clear podium"
  },
  {
    title: "Yard Work Portrait",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-yard-worker.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A landscaping worker trimming grass near a wooden fence"
  },
  {
    title: "Residential Team",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-landscaping-team.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "Two landscaping workers maintaining a residential yard"
  },
  {
    title: "Sidewalk Trim",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-sidewalk-trim.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A worker trimming along a sunny sidewalk"
  },
  {
    title: "Wildflowers And Mower",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-wildflowers-mower.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A mower moving through a yard with yellow flowers in the foreground"
  },
  {
    title: "Tree Trimmer",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-tree-trimmer.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A worker trimming near a large tree in a residential yard"
  },
  {
    title: "Green Valley",
    category: "street",
    label: "Street Photography",
    src: "nature-green-alley.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A green alleyway framed by trees and houses"
  },
  {
    title: "Backyard Swing",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-backyard-swing.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A quiet backyard swing beneath leafy branches"
  },
  {
    title: "Mower In Motion",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-mower-sidewalk.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A worker mowing grass beside parked cars"
  },
  {
    title: "Work Truck",
    category: "street",
    label: "Street Photography",
    src: "nature-landscaping-truck.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A landscaping truck parked near a residential street"
  },
  {
    title: "Park Bench",
    category: "street",
    label: "Street Photography",
    src: "nature-park-bench.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A bench in a leafy park near a small book donation box"
  },
  {
    title: "Lake Shade",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-park-lake.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A park lake framed by trees and benches"
  },
  {
    title: "Dragonfly Study",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-dragonfly.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A red dragonfly perched on a small rock"
  },
  {
    title: "Tree Line",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-park-benches.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "Park benches beneath trees with city buildings in the distance"
  },
  {
    title: "Creek Woods",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-creek-woods.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A wooded creek area with fallen logs and deep green foliage"
  },
  {
    title: "Forest Path",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-forest-path.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A narrow path through a green wooded area"
  },
  {
    title: "Bridge Clearing",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-bridge-clearing.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A park clearing with benches and a footbridge"
  },
  {
    title: "Bridge Sun",
    category: "nature",
    label: "Nature & Landscapes",
    src: "nature-bridge-sun.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A bridge cutting through a wooded park under bright sun"
  },
  {
    title: "Red Coupe",
    category: "street",
    label: "Street Photography",
    src: "street-red-sports-car.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A red sports car parked in a concrete garage"
  },
  {
    title: "Black Truck",
    category: "street",
    label: "Street Photography",
    src: "street-black-truck.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A black truck parked near a building entrance"
  },
  {
    title: "Driveway Porsche",
    category: "street",
    label: "Street Photography",
    src: "street-black-porsche.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A black Porsche parked in a driveway near a blue house"
  },
  {
    title: "Night BMW",
    category: "street",
    label: "Street Photography",
    src: "street-white-bmw-night.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A white BMW parked at night with red tail lights"
  },
  {
    title: "Vintage Street",
    category: "street",
    label: "Street Photography",
    src: "street-vintage-car.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "A vintage red car parked in front of a home"
  },
  {
    title: "Taco Shop",
    category: "street",
    label: "Street Photography",
    src: "street-taco-shop.webp",
    ratio: "2 / 3",
    span: "tall",
    alt: "A colorful taco shop storefront with a curbside pickup sign"
  }
];

const designItems = [
  {
    title: "Encuentro Con Dios",
    category: "design",
    label: "Digital Flyer",
    kind: "design",
    src: "design-encuentro-dios.webp",
    ratio: "4 / 5",
    span: "tall",
    alt: "Event flyer for Encuentro Con Dios with singer, dove, and church branding"
  },
  {
    title: "Vigilia",
    category: "design",
    label: "Digital Flyer",
    kind: "design",
    src: "design-vigilia.webp",
    ratio: "4 / 5",
    span: "tall",
    alt: "Purple vigilia event flyer with worship singers and church branding"
  },
  {
    title: "Thanksgiving",
    category: "design",
    label: "Digital Flyer",
    kind: "design",
    src: "design-thanksgiving.webp",
    ratio: "4 / 5",
    span: "tall",
    alt: "Orange and black Thanksgiving dinner flyer for a church event"
  },
  {
    title: "Domingo De Resurreccion",
    category: "design",
    label: "Digital Flyer",
    kind: "design",
    src: "design-resurrection.webp",
    ratio: "4 / 5",
    span: "tall",
    alt: "Black and white resurrection Sunday flyer with cross and worship imagery"
  },
  {
    title: "Bautizos",
    category: "design",
    label: "Digital Flyer",
    kind: "design",
    src: "design-bautizos.webp",
    ratio: "16 / 9",
    span: "wide",
    alt: "Black and white baptism and child presentation event graphic"
  },
  {
    title: "Encounter With God",
    category: "design",
    label: "T-Shirt Design",
    kind: "design",
    src: "design-tee-art.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "Black and white typography artwork for Encounter With God shirt design"
  },
  {
    title: "Tee Mockup",
    category: "design",
    label: "T-Shirt Design",
    kind: "design",
    src: "design-tee-mockup.webp",
    ratio: "3 / 2",
    span: "wide",
    alt: "Black t-shirt mockup showing front and back Encounter With God design"
  }
];

const galleries = {
  creative: {
    items: [...photoItems, ...designItems],
    container: document.getElementById("photoGallery")
  }
};

const categoryNames = {
  faith: "Faith-Based",
  nature: "Nature & Landscapes",
  street: "Street Photography",
  design: "Graphic Design"
};

let activeGalleryName = "creative";
let activeFilter = "faith";
let activeItems = [];
let activeIndex = 0;
let galleryRenderTimer = 0;
let galleryRevealTimer = 0;

function assetPath(fileName) {
  return `assets/${fileName}`;
}

function buildGalleryMarkup(items, galleryName) {
  return items.map((item, index) => {
    const classes = ["work-card", item.kind === "design" ? "is-design" : ""].filter(Boolean).join(" ");
    const revealIndex = Math.min(index, 8);
    return `
      <article class="${classes}" style="--card-index: ${revealIndex}">
        <button type="button" data-image="${assetPath(item.src)}" data-index="${index}" data-gallery="${galleryName}" data-title="${item.title}" data-label="${item.label}" data-alt="${item.alt}">
          <img src="${assetPath(item.src)}" alt="${item.alt}" loading="lazy">
        </button>
      </article>
    `;
  }).join("");
}

function paintGallery(gallery, items, galleryName) {
  gallery.container.innerHTML = buildGalleryMarkup(items, galleryName);
}

function renderGallery(galleryName, filter = "faith", options = {}) {
  const gallery = galleries[galleryName];
  const filteredItems = gallery.items.filter((item) => item.category === filter);
  const shouldAnimate = options.animate && !reducedMotionPreference.matches;
  activeGalleryName = galleryName;
  activeFilter = filter;
  activeItems = filteredItems;
  activeIndex = 0;

  window.clearTimeout(galleryRenderTimer);
  window.clearTimeout(galleryRevealTimer);

  if (!shouldAnimate) {
    gallery.container.classList.remove("is-transitioning", "is-revealing");
    gallery.container.removeAttribute("aria-busy");
    paintGallery(gallery, filteredItems, galleryName);
    return;
  }

  gallery.container.setAttribute("aria-busy", "true");
  gallery.container.classList.remove("is-revealing");
  gallery.container.classList.add("is-transitioning");

  galleryRenderTimer = window.setTimeout(() => {
    paintGallery(gallery, filteredItems, galleryName);
    gallery.container.classList.remove("is-transitioning");
    gallery.container.classList.add("is-revealing");

    galleryRevealTimer = window.setTimeout(() => {
      gallery.container.classList.remove("is-revealing");
      gallery.container.removeAttribute("aria-busy");
    }, 620);
  }, 180);
}

function setActiveButton(button) {
  const galleryName = button.dataset.gallery;
  document
    .querySelectorAll(`[data-gallery="${galleryName}"]`)
    .forEach((item) => item.classList.remove("is-active"));
  button.classList.add("is-active");
}

function getLightboxCategory(item) {
  if (item.category === "design") {
    return `${categoryNames.design} / ${item.label}`;
  }

  return categoryNames[item.category] || item.label;
}

function updateLightbox() {
  const lightbox = document.getElementById("lightbox");
  const image = document.getElementById("lightboxImage");
  const title = document.getElementById("lightboxTitle");
  const category = document.getElementById("lightboxCategory");
  const counter = document.getElementById("lightboxCounter");
  const item = activeItems[activeIndex];

  if (!item) {
    return;
  }

  image.src = assetPath(item.src);
  image.alt = item.alt;
  title.textContent = item.title;
  category.textContent = getLightboxCategory(item);
  counter.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(activeItems.length).padStart(2, "0")}`;
  lightbox.dataset.filter = activeFilter;
  lightbox.dataset.gallery = activeGalleryName;
}

function moveLightbox(direction) {
  if (!activeItems.length) {
    return;
  }

  activeIndex = (activeIndex + direction + activeItems.length) % activeItems.length;
  updateLightbox();
}

function openLightbox(trigger) {
  const lightbox = document.getElementById("lightbox");
  activeIndex = Number(trigger.dataset.index) || 0;
  updateLightbox();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  document.querySelector(".lightbox-close").focus();
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  const image = document.getElementById("lightboxImage");
  const title = document.getElementById("lightboxTitle");
  const category = document.getElementById("lightboxCategory");
  const counter = document.getElementById("lightboxCounter");
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
  image.removeAttribute("src");
  title.textContent = "";
  category.textContent = "";
  counter.textContent = "01 / 01";
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    if (filter === activeFilter && button.dataset.gallery === activeGalleryName) {
      return;
    }

    setActiveButton(button);
    renderGallery(button.dataset.gallery, filter, { animate: true });
    button.setAttribute("aria-label", categoryNames[filter] || filter);
  });
});

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-image]");
  if (trigger) {
    openLightbox(trigger);
  }
  if (event.target.id === "lightbox") {
    closeLightbox();
  }
});

document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
document.querySelector(".lightbox-prev").addEventListener("click", () => moveLightbox(-1));
document.querySelector(".lightbox-next").addEventListener("click", () => moveLightbox(1));

document.addEventListener("keydown", (event) => {
  const lightbox = document.getElementById("lightbox");
  const lightboxIsOpen = lightbox.classList.contains("is-open");

  if (event.key === "Escape") {
    closeLightbox();
  }

  if (!lightboxIsOpen) {
    return;
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveLightbox(-1);
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    moveLightbox(1);
  }
});

renderGallery("creative", "faith");

function selectWorkCollection() {
  const showVideo = window.location.hash === "#video-work";
  document.getElementById("photography-work").hidden = showVideo;
  const videos = document.getElementById("video-work");
  videos.hidden = !showVideo;
  if (!showVideo) {
    videos.querySelectorAll("iframe").forEach((frame) => {
      if (frame.dataset.wasVisible === "true") frame.src = frame.src;
      frame.dataset.wasVisible = "false";
    });
  } else {
    videos.querySelectorAll("iframe").forEach((frame) => { frame.dataset.wasVisible = "true"; });
  }
  document.querySelectorAll(".work-navigation a").forEach((link) => {
    link.setAttribute("aria-current", String((link.hash === "#video-work") === showVideo));
  });
}
window.addEventListener("hashchange", selectWorkCollection);
selectWorkCollection();
