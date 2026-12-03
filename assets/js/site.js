/* WhatsApp CTA messages and Meta Pixel. */
const CELLEBRATION = {
  phone: "553399758918",
  brand: "Cellebration Marketing Empresarial",
};
document.querySelectorAll("a.btn").forEach((button) => {
  const plan = button.dataset.plan;
  const action = button.dataset.contactAction || button.textContent.trim();
  const details = plan ? " Tenho interesse no plano " + plan + "." : "";
  const message =
    "Olá, equipe Cellebration! Vim pelo site e cliquei em “" +
    action +
    "”. Gostaria de conversar sobre os planos de anúncios no painel LED." +
    details;
  button.href =
    "https://wa.me/" +
    CELLEBRATION.phone +
    "?text=" +
    encodeURIComponent(message);
  button.target = "_blank";
  button.rel = "noopener noreferrer";
  if (!button.hasAttribute("aria-label"))
    button.setAttribute(
      "aria-label",
      action + ": falar com a equipe Cellebration pelo WhatsApp",
    );
});
!(function (f, b, e, v, n, t, s) {
  if (f.fbq) return;
  n = f.fbq = function () {
    n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
  };
  if (!f._fbq) f._fbq = n;
  n.push = n;
  n.loaded = !0;
  n.version = "2.0";
  n.queue = [];
  t = b.createElement(e);
  t.async = !0;
  t.src = v;
  s = b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t, s);
})(
  window,
  document,
  "script",
  "https://connect.facebook.net/en_US/fbevents.js",
);
fbq("init", "1401946557575886");
fbq("track", "PageView");
