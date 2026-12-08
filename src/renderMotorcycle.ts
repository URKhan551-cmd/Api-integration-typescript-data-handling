import type {Motorcycle} from "./types/handle.ts";

// html XSS cross site scripting prevention
function escapeHtml(value: string) : string {
    return value.replace(/[&<>"']/g, (character) => {
        const entities: Record<string, string> = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        };

        return entities[character];
    } );
}
// 1. replace() searches the string for dangerous HTML characters.
// 2. The regular expression identifies five characters.
// 3. The callback receives each matching character.
// 4. The lookup object returns its HTML-safe representation.
// escapeHtml("<script>alert(1)</script>");
// Produces:
// &lt;script&gt;alert(1)&lt;/script&gt;
// The browser displays it as text instead of interpreting it as a script element.



export function renderMotorcycleCard(motorcycle: Motorcycle) : string {
    return `
    <article class="motorcycle-card">
      <img
        src="${escapeHtml(motorcycle.image_url)}"
        alt="${escapeHtml(motorcycle.name)}"
        class="motorcycle-card-image"
      />
      <div class="motorcycle-card-body">
        <span class="motorcycle-card-year-badge">
          ${motorcycle.year}
        </span>

        <h2 class="motorcycle-card-title">
          ${escapeHtml(motorcycle.name)}
        </h2>

        <p class="motorcycle-card-manufacturer">
          ${escapeHtml(motorcycle.manufacturer)}
        </p>
         <span class="motorcycle-card-category">
          ${escapeHtml(motorcycle.category)}
        </span>

        <p class="motorcycle-card-description">
          ${escapeHtml(motorcycle.description)}
        </p>

        <p class="motorcycle-card-price">
          $${motorcycle.price.toLocaleString("en-US")}
        </p>
      </div>
    </article>
    `;
}