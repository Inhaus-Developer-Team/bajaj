document.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (!event.target.matches(".hamburger-menu, .navlink.dropdown")) return;

  event.preventDefault();
  event.target.click();
});
