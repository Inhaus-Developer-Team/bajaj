(() => {
  const origin = "https://bajaj.contact.forms.curbe.com.ec";
  const frames = [...document.querySelectorAll("iframe.curbe-form")];

  window.addEventListener("message", ({ origin: sender, source, data }) => {
    if (sender !== origin || !data || typeof data !== "object") return;
    const frame = frames.find((item) => source && item.contentWindow === source);
    if (!frame) return;

    const newsletter = frame.src === origin + "/news-letter";
    const value = data.type === "resize" ? data.value : newsletter ? data.frameHeight : null;
    if (typeof value !== "number" && typeof value !== "string") return;
    const height = Number(value);
    if (!Number.isFinite(height) || height <= 0 || height > 5000) return;

    frame.style.height = `${Math.max(140, Math.ceil(height) - (newsletter ? 65 : 0))}px`;
  });
})();
