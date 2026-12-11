function followingNavBar(){
    const navBar=document.querySelector('.navbar');
    if (!navBar) return;

    const navOffsetTop = navBar.offsetTop;
    function handleScroll() {
        if (window.scrollY >= navOffsetTop) {
            navBar.classList.add('is-stuck');
            document.body.style.paddingTop = `${navBar.offsetHeight}px`;
        } else {
            navBar.classList.remove('is-stuck');
            document.body.style.paddingTop = "0px";
        }
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
}
document.addEventListener("DOMContentLoaded", followingNavBar);

function initScrapbookModal() {
  const modal = document.getElementById("photoModal");
  const modalTitle = document.getElementById("photoModalTitle");
  const modalImg = document.getElementById("photoModalImg");
  const closeBtn = document.getElementById("closePhotoModal");
  const images = document.querySelectorAll(".clickable-img");

  if (!modal || !modalTitle || !modalImg || !closeBtn) return;

  const PLACEHOLDER_IMG = "../images/ph.jpg";

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    modalImg.src = PLACEHOLDER_IMG;
    modalTitle.textContent = "";
  }


  images.forEach((img) => {
    img.addEventListener("click", () => {
      const card = img.closest(".rounded-4");
      const captionText = card ? card.querySelector("span")?.textContent.trim() : "";

      modalTitle.textContent = img.alt.trim() || captionText || "Photo Preview";
      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

document.addEventListener("DOMContentLoaded", initScrapbookModal);

function hidingNavbar(){
  const navbarToggle=document.querySelector('.navbar-toggle');
  const navbarMenu  =document.querySelector('.navbar-menu');
  navbarToggle.addEventListener('click',()=>{
  navbarToggle.classList.toggle('is-active');
  navbarMenu.classList.toggle('is-active');});
}
document.addEventListener("DOMContentLoaded", hidingNavbar);