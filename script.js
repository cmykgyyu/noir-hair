
document.addEventListener("DOMContentLoaded", () => {

  // ページ内リンクを滑らかに移動
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // 予約フォームの送信処理
  const form = document.querySelector("#reservation-form");

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      form.innerHTML = `
        <div class="success-message">
          <h3>THANK YOU</h3>
          <p>予約希望を受け付けました。</p>
          <p>内容を確認のうえ、ご連絡いたします。</p>
        </div>
      `;
    });
  }

  // スクロール時のフェードイン
  const fadeElements = document.querySelectorAll(
    ".section, .staff-card, .concept-photo"
  );

  fadeElements.forEach(element => {
    element.classList.add("fade-in");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  fadeElements.forEach(element => {
    observer.observe(element);
  });

  console.log("NØIR HAIR website loaded!");

});
