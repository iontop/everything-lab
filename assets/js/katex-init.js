// assets/js/katex-init.js
document.addEventListener("DOMContentLoaded", () => {
  const initKaTeX = () => {
    if (window.renderMathInElement) {
      renderMathInElement(document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    } else {
      setTimeout(initKaTeX, 50);
    }
  };
  initKaTeX();
});