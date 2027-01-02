// A static guide stays fully readable without JavaScript. Filter only the
// contents, preserving the full article and direct section links.
const search = document.querySelector(".guide-search");
const items = [...document.querySelectorAll(".guide-toc li")];
const empty = document.querySelector(".guide-empty");
if (search && empty) {
  search.hidden = false;
  search.querySelector("input").addEventListener("input", (event) => {
    const terms = event.target.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const item of items) {
      item.hidden = !terms.every(term => item.textContent.toLowerCase().includes(term));
      if (!item.hidden) visible++;
    }
    empty.hidden = visible !== 0;
  });
}
