// =========================================================
// HACKATHON & PROJECT HUB - LIVE SEARCH & TECH FILTERS
// =========================================================

// 1. Grab the elements we need from the page
const searchInput = document.getElementById("project-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const noResultsMessage = document.getElementById("no-results");

// 2. Keep track of the current search text and selected tech filter
let searchQuery = "";
let activeTag = "all";

/**
 * Checks every project card against both the search text and the active tech tag,
 * then shows or hides each card accordingly.
 */
function filterProjects() {
  let visibleCount = 0;

  projectCards.forEach((card) => {
    // Read the card's title and description in lowercase for case-insensitive matching
    const title = card.querySelector(".project-title").textContent.toLowerCase();
    const description = card.querySelector(".project-description").textContent.toLowerCase();

    // Collect all visible tech tag names inside this card into an array
    const tagElements = card.querySelectorAll(".tech-tags li");
    const tags = Array.from(tagElements).map((tag) => tag.textContent.trim().toLowerCase());

    // Read any extra filter categories (like "AI / NLP") from data-categories
    const categories = (card.dataset.categories || "")
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    // Combine visible tags and extra categories for filter button matching
    const filterTerms = [...tags, ...categories];

    // Check if the search text appears in the title, description, or any tech tag
    const matchesSearch =
      searchQuery === "" ||
      title.includes(searchQuery) ||
      description.includes(searchQuery) ||
      tags.some((tag) => tag.includes(searchQuery));

    // Check if the selected filter button is "all" or matches a card's tag/category
    const matchesTag = activeTag === "all" || filterTerms.includes(activeTag);

    // Show the card only if it passes BOTH checks
    const shouldShow = matchesSearch && matchesTag;
    card.hidden = !shouldShow;

    if (shouldShow) {
      visibleCount++;
    }
  });

  // Show the "No projects match..." message only when 0 cards are visible
  noResultsMessage.hidden = visibleCount > 0;
}

// 3. Filter live as the user types in the search box
searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value.trim().toLowerCase();
  filterProjects();
});

// 4. Filter and highlight the active button when a tech button is clicked
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Remove the active highlight from all buttons first
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    // Highlight the button that was just clicked
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // Save the chosen tag (stored in the button's data-tag attribute) and re-filter
    activeTag = button.dataset.tag.toLowerCase();
    filterProjects();
  });
});
