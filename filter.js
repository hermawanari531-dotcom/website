const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".athlete-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    // remove active class
    filterButtons.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    cards.forEach(card => {
      if (filter === "all" || card.getAttribute("data-category") === filter) {
        card.classList.remove("hide");
      } else {
        card.classList.add("hide");
      }
    });

  });
});
