const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const projectCount = document.getElementById("project-count");

const updateProjects = (filter) => {
  let visible = 0;

  projectCards.forEach((card) => {
    const tags = card.dataset.tags.split(" ");
    const matches = filter === "all" || tags.includes(filter);
    card.classList.toggle("is-hidden", !matches);
    if (matches) visible += 1;
  });

  projectCount.textContent = String(visible);
};

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    updateProjects(button.dataset.filter);
  });
});

updateProjects("all");
