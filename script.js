// search suggestion
const searchInput = document.getElementById("search-input");
const suggestions = document.getElementById("header-search-suggestion");

searchInput.addEventListener("focus", () => {
  suggestions.style.display = "flex";
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".header_search_box")) {
    suggestions.style.display = "none";
  }
});

// Desserts Dropdown
const li = document.getElementById("desserts-open-div");
const div = document.getElementById("desserts-div");
li.addEventListener("click", () => {
  div.classList.toggle("show");
});

// Header Login Popup
const openBtn = document.getElementById("header-open-login");
  const closeBtn = document.getElementById("header-login-closeBtn");
  const popup = document.getElementById("header-open-login-popup");

  openBtn.onclick = () => {
    popup.style.display = "block";
    document.body.style.overflow = "hidden";
  }

  closeBtn.onclick = () => {
    popup.style.display = "none";
    document.body.style.overflow = "auto";
  }

// Header Login Change
const btn = document.getElementById("header-login-change-txt");
const input = document.getElementById("header-login-change-placeholder-txt");
let clicked = false;
btn.onclick = () => {
    if (!clicked) {
      btn.textContent = "With Email";
      input.placeholder = "Enter Mobile Number";
      clicked = true;
    } else {
      btn.textContent = "With Mobile";
      input.placeholder = "Enter Email ID";
      clicked = false;                              
    }
}

window.addEventListener('load', () => {
  // Contact Section Popup
  const contact_section_openBtn = document.getElementById("contact_section_openBtn");
  const contact_section_closeBtn = document.getElementById("contact_section_closeBtn");
  const contact_section_popup = document.getElementById("contact_section_popup");
  if(contact_section_openBtn && contact_section_closeBtn && contact_section_popup){
    contact_section_openBtn.onclick = () => {
      contact_section_popup.classList.add("show");
      document.body.classList.add("contact_section_no-scroll");
    };
    contact_section_closeBtn.onclick = () => {
      contact_section_popup.classList.remove("show");
      document.body.classList.remove("contact_section_no-scroll");
    };
  }

  // Blogs
function blogs_setupToggle(blogs_openBtnId, blogs_closeBtnId, blogs_openContainerId, blogs_closeContainerId){
  const blogs_openBtn = document.getElementById(blogs_openBtnId);
  const blogs_closeBtn = document.getElementById(blogs_closeBtnId);
  const blogs_openContainer = document.getElementById(blogs_openContainerId);
  const blogs_closeContainer = document.getElementById(blogs_closeContainerId);
  if(blogs_openBtn && blogs_closeBtn && blogs_openContainer && blogs_closeContainer){
    blogs_openBtn.addEventListener("click", () => {
      blogs_openContainer.style.display = "none";
      blogs_closeContainer.style.display = "block";
    });
    blogs_closeBtn.addEventListener("click", () => {
      blogs_closeContainer.style.display = "none";
      blogs_openContainer.style.display = "block";
    });
  }
}
blogs_setupToggle(
  "blog-section-1-open-btn",
  "blog-section-1-close-btn",
  "blog-section-1-right-open-container",
  "blog-section-1-right-close-container"
);
blogs_setupToggle(
  "blog-section-2-open-btn",
  "blog-section-2-close-btn",
  "blog-section-2-right-open-container",
  "blog-section-2-right-close-container"
);
blogs_setupToggle(
  "blog-section-3-open-btn",
  "blog-section-3-close-btn",
  "blog-section-3-right-open-container",
  "blog-section-3-right-close-container"
);
blogs_setupToggle(
  "blog-section-4-open-btn",
  "blog-section-4-close-btn",
  "blog-section-4-right-open-container",
  "blog-section-4-right-close-container"
);

  // SECTION 1 Slider
  const slides = document.querySelectorAll('.section_1_slide');
  let current = 0;
  if(slides.length > 0){
    setInterval(() => {
      slides[current].classList.remove('section_1_slide_active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('section_1_slide_active');
    }, 2000);
  }

  // SECTION 3 Change Text
  const section_3_heading = document.getElementById("section-3-heading");
  const section_3_para = document.getElementById("section-3-para");
  if(section_3_heading && section_3_para){
    const section_3_headings = [
      "Saurabh Mehra, Madurai", 
      "Meenakshi Verma, Pudukottai", 
      "Anmol Gaba, Chennai"
    ];
    const section_3_paragraphs = [
      "Always a delight coming here for pastries. This The Dessert House outlet may not be very spacious but their pastries are lip smacking good. Loved hazelnut pastry among the ones i tried. Value for money and a must visit place!", 
      "I love all The Dessert House products but the chocolate overload brownie has been my all-time favourite and truly justifies its name with its rich chocolate gooeyness. The Dessert House is truly one of our favourite places!", 
      "The Dessert House is an outlet which will always top our priority list. Scrumptious warm brownies that melt in your mouth leaving you a heavenly sensation exactly what visiting The Dessert House  feels like"
    ];
    let section_3_index = 0;
    setInterval(() => {
      section_3_heading.textContent = section_3_headings[section_3_index];
      section_3_para.textContent = section_3_paragraphs[section_3_index];
      section_3_index++;
      if(section_3_index >= section_3_headings.length) section_3_index = 0;
    }, 2000);
  }
});

// FAQ
const faqQuestions = document.querySelectorAll(".faq_question");
faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;

    if (answer.style.display === "block") {
      answer.style.display = "none";
      question.textContent = "+ " + question.textContent.slice(2);
    } else {
      answer.style.display = "block";
      question.textContent = "- " + question.textContent.slice(2);
    }
  });
});

// Desserts Hover Image
const cards = document.querySelectorAll('.desserts_card img');
cards.forEach(img => {
  const original = img.src;
  const hoverImg = img.dataset.hover;
  img.addEventListener('mouseenter', () => {
    img.src = hoverImg;
  });

  img.addEventListener('mouseleave', () => {
    img.src = original;
  });
});