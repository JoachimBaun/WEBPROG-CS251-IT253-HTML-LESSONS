function followingNavBar(){
    const navBar=document.querySelector('.top_nav_bar');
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