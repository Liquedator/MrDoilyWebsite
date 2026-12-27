async function populateMerch() {
    const response = await fetch("./data/merch.json");
    const jsonData = await response.json();

    const availableContainer = document.getElementById("availableContainer");
    const soldOutContainer = document.getElementById("soldOutContainer");

    let itemsAvailable = false;
    let soldOutCaption = false;

    for (const merch of jsonData) {
        const merchItem = document.createElement("div");
        merchItem.classList.add("merchItem");

        const name = document.createElement("div");
        name.classList.add("merchName");

        const span = document.createElement("span");
        span.textContent = merch.name;

        name.appendChild(span);
        merchItem.appendChild(name);

        const price = document.createElement("div");
        price.classList.add("merchPrice");
        price.textContent = merch.price;
        merchItem.appendChild(price);

        const slideshow = createMerchSlideshow(merch.sku, merch.ext);
        merchItem.appendChild(slideshow);

        const desc = document.createElement("div");
        desc.classList.add("merchDesc");
        desc.textContent = merch.desc;
        merchItem.appendChild(desc);

        if (merch.available) {
            itemsAvailable = true;

            const buyBtn = document.createElement("a");

            buyBtn.href = merch.link;
            buyBtn.target = "_blank";
            buyBtn.rel = "noopener noreferrer";

            buyBtn.innerHTML = "<div class='buyButton'>Buy Now</div>";
            merchItem.appendChild(buyBtn);

            availableContainer.appendChild(merchItem);
        }
        else {
            if (!soldOutCaption) {
                const soldOutTitle = document.getElementById("soldOutTitle");
                soldOutTitle.innerHTML = "<h1><b>Sold Out</b></h1>";

                const soldOutSubtitle = document.getElementById("soldOutSubtitle");
                soldOutSubtitle.innerHTML = "<h2>Sorry, these are all gone... they may or may not return (probably won't)</h2>";

                soldOutCaption = true;
            }

            const soldOut = document.createElement("div");
            soldOut.classList.add("soldOut");
            soldOut.textContent = "Sold Out";
            merchItem.appendChild(soldOut);
            soldOutContainer.appendChild(merchItem);
        }

        const mainMerchSubtitle1 = document.getElementById("mainMerchSubtitle1");
        const mainMerchSubtitle2 = document.getElementById("mainMerchSubtitle2");

        if (itemsAvailable) {
            mainMerchSubtitle1.innerHTML = "<h2>All of our merch is sold on our <a href='https://mrdoily.bandcamp.com/merch' target='_blank' class='underlineText'>bandcamp</a> page, you will be redirected there!</h2>"

            mainMerchSubtitle2.innerHTML = "<h2>Prices are before shipping.<br>To avoid this dastardly fee, consider coming to a <a href='../gigs.html' target='_blank' class='underlineText'>gig</a> to pick some up in person!</h2>"
        }
        else {
            mainMerchSubtitle1.innerHTML = "<h2>Unfortunately, we have nothing left to sell (thank you so much)!<br>We'll have more goodies for you soon!</h2>"
        }
    }
}

function createSlide(photo) {
    const picture = document.createElement("picture");
    picture.classList.add("slide");

    const source = document.createElement("source");
    source.type = "image/webp";
    source.srcset = photo.webp;

    const img = document.createElement("img");
    img.src = photo.fallback;
    img.alt = photo.alt;

    picture.appendChild(source);
    picture.appendChild(img);

    return picture;
}

function createMerchSlideshow(sku, ext) {
    const container = document.createElement("div");
    container.classList.add("merchSlideshow");

    const track = document.createElement("div");
    track.classList.add("track");

    for (let i = 0; i < ext.length; i++) {
        const path = "../img/merch/" + sku + "/" + (i + 1);

        const slide = createSlide({
            webp: path + ".webp",
            fallback: path + ext[i],
            alt: sku + " image " + (i + 1)
        });

        track.appendChild(slide);
    }

    container.appendChild(track);

    const prev = document.createElement("button");
    prev.classList.add("prev");
    prev.textContent = "❮";
    prev.setAttribute("aria-label", "Previous image");

    const next = document.createElement("button");
    next.classList.add("next");
    next.textContent = "❯";
    next.setAttribute("aria-label", "Next image");

    container.appendChild(prev);
    container.appendChild(next);

    initialiseSlideshow(container);

    return container;
}

async function populateSlideshow() {
    const response = await fetch("./data/aboutpics.json");
    const jsonData = await response.json();

    const container = document.querySelector(".aboutPics");
    const track = container.querySelector(".track");

    for (const photo of shuffle(jsonData)) {
        const slide = createSlide({
            webp: photo.imgLink + ".webp",
            fallback: photo.imgLink + ".jpg",
            alt: photo.alt
        });

        track.appendChild(slide);
    }

    initialiseSlideshow(container);
}

function initialiseSlideshow(container) {
    const track = container.querySelector(".track");
    const slides = track.querySelectorAll(".slide");
    const next = container.querySelector(".next");
    const prev = container.querySelector(".prev");

    let index = 0;
    let isAnimating = false;

    function updateButtons() {
        prev.hidden = index === 0;
        next.hidden = index >= slides.length - 1;
    }

    function moveSlide(direction) {
        if (isAnimating) return;

        const nextIndex = index + direction;

        if (nextIndex < 0 || nextIndex >= slides.length) return;

        index = nextIndex;
        isAnimating = true;

        track.style.transform = `translateX(-${index * 100}%)`;

        updateButtons();

        setTimeout(() => {
            isAnimating = false;
        }, 450);
    }

    next.addEventListener("click", () => moveSlide(1));
    prev.addEventListener("click", () => moveSlide(-1));

    updateButtons();
}

if (document.querySelector(".aboutPics")) {
    populateSlideshow();
}

if (document.getElementById("availableContainer")) {
    populateMerch();
}