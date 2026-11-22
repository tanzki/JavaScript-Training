window.addEventListener("scroll", function () {
  localStorage.setItem("vscodePreviewScroll", window.scrollY);
});

// Ibalik ang scroll position pagkatapos mag-load ng lahat (kasama images/CSS)
window.addEventListener("load", function () {
  const savedScroll = localStorage.getItem("vscodePreviewScroll");
  if (savedScroll !== null) {
    window.scrollTo(0, parseInt(savedScroll, 10));
  }
});