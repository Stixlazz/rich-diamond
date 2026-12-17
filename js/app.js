// Find the empty <main id="menu"> in index.html
const menuEl = document.getElementById("menu");

// Turn a number like 2000 into "R2 000"
function formatPrice(amount) {
  if (amount === undefined) return "–";
  return "R" + amount.toLocaleString("en-ZA");
}

// Build the HTML for one drink
function renderItem(item, hasTwoPrices) {
  const size = item.size ? `<span class="size">${item.size}</span>` : "";
  const desc = item.desc ? `<p class="desc">${item.desc}</p>` : "";

  const prices = hasTwoPrices
    ? `<div class="prices"><span>${formatPrice(item.price)}</span><span>${formatPrice(item.price2)}</span></div>`
    : `<span class="price">${formatPrice(item.price)}</span>`;

  return `
    <div class="item">
      <div class="item-info">
        <h3>${item.name}${size}</h3>
        ${desc}
      </div>
      ${prices}
    </div>`;
}

// Build the HTML for one whole section
function renderSection(section) {
  const hasTwoPrices = Boolean(section.columns);

  const columnLabels = hasTwoPrices
    ? `<div class="col-labels"><span>${section.columns[0]}</span><span>${section.columns[1]}</span></div>`
    : "";

  const itemsHtml = section.items
    .map(item => renderItem(item, hasTwoPrices))
    .join("");

  return `
    <section id="${section.id}" class="menu-section">
      <h2>${section.title}</h2>
      ${columnLabels}
      ${itemsHtml}
    </section>`;
}

// Build every section and put it on the page
menuEl.innerHTML = MENU.map(renderSection).join("");

// ===== Section buttons =====
const sectionsNav = document.getElementById("sections");

sectionsNav.innerHTML = MENU
  .map(section => `<a href="#${section.id}">${section.title}</a>`)
  .join("");


// ===== Search =====
const searchInput = document.getElementById("search");
const noResults = document.getElementById("no-results");

searchInput.addEventListener("input", () => {
  const term = searchInput.value.trim().toLowerCase();
  let totalFound = 0;

  document.querySelectorAll(".menu-section").forEach(section => {
    const sectionTitle = section.querySelector("h2").textContent.toLowerCase();
    let foundInSection = 0;

    section.querySelectorAll(".item").forEach(item => {
      const itemText = item.textContent.toLowerCase();
      const isMatch = itemText.includes(term) || sectionTitle.includes(term);

      item.hidden = !isMatch;
      if (isMatch) foundInSection++;
    });

    section.hidden = foundInSection === 0;
    totalFound += foundInSection;
  });

  // Hide the section buttons while searching
  sectionsNav.hidden = term !== "";

  // Show a message if nothing matched
  noResults.hidden = totalFound > 0;
  noResults.textContent = `No drinks match "${searchInput.value.trim()}". Try a brand like Hennessy, or a type like cider.`;
});
