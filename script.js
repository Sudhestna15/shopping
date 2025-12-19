const imageData = {
    caps: {
        black: {
            main: "i1.jpg",
            poses: ["i11.jpg", "i12.jpg", "i13.jpg"]
        },
        grey: {
            main: "i2.jpg",
            poses: ["i21.jpg", "i22.jpg", "i23.jpg"]
        }
    },

    laptops: {
        black: {
            main: "lap.webp",
            poses: [ "lap2.webp", "lap1.webp"],
            
        },
        grey: {
            main: "lapb.webp",
            poses: ["lap2.webp", "lap1.webp"],

        }
    }
};

/* ================= PRODUCT GALLERY LOGIC ================= */

document.querySelectorAll(".product-detail").forEach(section => {

    const category = section.dataset.category;
    const mainImg = section.querySelector(".mainimg");
    const poses = section.querySelectorAll(".pose-img");
    const thumbs = section.querySelectorAll(".thumb");
const title=document.querySelector(".title");
const rating=document.querySelector(".rating");
const price=document.querySelector(".price");
    if (!imageData[category]) return;

    let selectedColor = "black";

    // Initial load
    mainImg.src = imageData[category][selectedColor].main;

    poses.forEach((img, i) => {
        if (imageData[category][selectedColor].poses[i]) {
            img.src = imageData[category][selectedColor].poses[i];
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });

    // Pose click
    poses.forEach(img => {
        img.addEventListener("click", () => {
            mainImg.src = img.src;
        });
    });

    // Thumb hover + click
    thumbs.forEach(thumb => {

        thumb.addEventListener("mouseover", () => {
            mainImg.src = thumb.src;
        });

        thumb.addEventListener("mouseleave", () => {
            mainImg.src = imageData[category][selectedColor].main;
        });

        thumb.addEventListener("click", () => {
            selectedColor = thumb.dataset.color;

            mainImg.src = imageData[category][selectedColor].main;
            if(title) title.textContent=thumb.dataset.title;
            if(rating) rating.textContent=thumb.dataset.rating;
            if(price) price.textContent=thumb.dataset.price;
           
            poses.forEach((img, i) => {
                if (imageData[category][selectedColor].poses[i]) {
                    img.src = imageData[category][selectedColor].poses[i];
                    img.style.display = "block";
                } else {
                    img.style.display = "none";
                }
            });
        });

    });

}); // ✅ THIS WAS MISSING

/* ================= CATEGORY CLICK + SCROLL ================= */

const products = document.querySelectorAll(".product-img");
const sections = document.querySelectorAll(".product-detail");

products.forEach(product => {
    product.addEventListener("click", () => {
        const target = product.dataset.target;
        const section = document.getElementById(target);

        sections.forEach(sec => sec.classList.remove("active"));

        section.classList.add("active");

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});
