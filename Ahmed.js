const searchInput = document.getElementById("searchInput");
const items = document.querySelectorAll(".item");

searchInput.addEventListener("input", function () {
  const value = searchInput.value.toLowerCase();

  items.forEach(item => {
    item.style.display = item.textContent.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
});

