// StyleSync - "Find your aesthetic" interactive chips
(() => {
  const STYLES = [
    ["Clean Girl", "#f3e3d3", "Slick buns, neutral basics, gold hoops. Effortless polish with minimal pieces.", "Tailored trousers · white tee · gold jewellery"],
    ["Old Money", "#e4dccb", "Quiet luxury: timeless cuts, soft knits and rich neutrals that never date.", "Camel coat · loafers · crisp shirt"],
    ["Streetwear", "#d9dde6", "Oversized silhouettes, sneakers and layers with attitude.", "Baggy denim · graphic hoodie · chunky sneakers"],
    ["Boho", "#ecd9c4", "Flowy fabrics, earthy tones and artisan details for a free-spirited feel.", "Maxi skirt · fringe bag · layered necklaces"],
    ["Y2K", "#f3d4e6", "Low-rise, shine and sparkle. Nostalgic, playful and a little extra.", "Baby tee · mini skirt · butterfly clips"],
    ["Cottagecore", "#dbe7d3", "Soft florals, puff sleeves and a dreamy countryside romance.", "Floral dress · cardigan · straw basket"],
    ["Minimalist", "#e3e3e3", "Clean lines, a tight palette and everything with purpose.", "Monochrome set · simple sandals · slim watch"]
  ];
  const chips = document.getElementById("chips"), card = document.getElementById("vibeCard");
  if (!chips || !card) return;
  const show = i => {
    const [name, color, text, fit] = STYLES[i];
    card.style.setProperty("--vibe", color);
    card.replaceChildren();
    const h = document.createElement("h3"), p = document.createElement("p"), f = document.createElement("small");
    h.textContent = name; p.textContent = text; f.textContent = "Try: " + fit;
    card.append(h, p, f);
    chips.querySelectorAll("button").forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
  };
  STYLES.forEach(([name, color], i) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = name; b.style.setProperty("--vibe", color);
    b.addEventListener("click", () => show(i));
    chips.append(b);
  });
  show(0);
})();
