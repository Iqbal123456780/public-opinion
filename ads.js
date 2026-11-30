(function () {
  "use strict";
  // Sidebar advertisement placements are intentionally disabled on article pages.
  // Keep the optional in-article placement unchanged.
  const base = "https://iqbal123456780.github.io/public-opinion/";
  const makeSlot = (kind, title, copy) => {
    const box = document.createElement("section");
    box.className = "pon-ad-slot pon-ad-" + kind;
    box.setAttribute("aria-label", "Advertisement placement");
    box.innerHTML = '<span class="pon-ad-label">ADVERTISEMENT</span><strong>' + title + '</strong><p>' + copy + '</p><a href="' + base + 'advertise.html">Promote your business here →</a>';
    return box;
  };
  const style = document.createElement("style");
  style.textContent = `
    .pon-ad-slot{box-sizing:border-box;background:#fff;border:1px dashed #c9c9c9;border-radius:8px;padding:18px;text-align:center;color:#555;font:14px/1.5 Arial,sans-serif;margin:22px 0}
    .pon-ad-slot .pon-ad-label{display:block;color:#888;font-size:10px;font-weight:700;letter-spacing:1.4px;margin-bottom:7px}
    .pon-ad-slot strong{display:block;color:#222;font-size:17px;margin-bottom:4px}
    .pon-ad-slot p{margin:0 0 8px!important;color:#666;font-size:13px}
    .pon-ad-slot a{color:#d71920;font-weight:700;text-decoration:none}
    .pon-ad-slot a:hover{text-decoration:underline}
    .pon-ad-inarticle{margin:28px 0;background:#fafafa}
  `;
  document.head.appendChild(style);
  const body = document.querySelector(".article-body,.article-content,article.article,.article");
  if (body && !body.querySelector(".pon-ad-inarticle")) {
    const headings = body.querySelectorAll("h2");
    const target = headings.length >= 3 ? headings[2] : (headings.length ? headings[0] : null);
    if (target) target.insertAdjacentElement("afterend", makeSlot("inarticle", "Put your message in the story", "A clearly labelled sponsored placement within this article."));
    else body.appendChild(makeSlot("inarticle", "Put your message in the story", "A clearly labelled sponsored placement within this article."));
  }
})();