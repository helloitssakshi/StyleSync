// StyleSync - app logic. Data is saved in the browser (localStorage).
document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const KEYS = { items: "stylesyncWardrobe", looks: "stylesyncSavedLooks", theme: "stylesyncTheme" };

  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  };
  const write = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { toast("Browser storage is full. Remove a few items."); return false; }
  };
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()));
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  let items = read(KEYS.items, []);
  let looks = read(KEYS.looks, []);
  let occasion = "";
  let current = null;

  // ---------- Toast ----------
  let toastTimer;
  function toast(message) {
    const t = $("toast");
    t.textContent = message;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  // ---------- Theme ----------
  const themeBtn = $("themeToggle");
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  }
  applyTheme(localStorage.getItem(KEYS.theme) || "dark");
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem(KEYS.theme, next); } catch {}
  });

  // ---------- Occasion selector ----------
  const cards = document.querySelectorAll(".occasion-card");
  cards.forEach(card => {
    card.setAttribute("aria-pressed", "false");
    card.addEventListener("click", () => {
      cards.forEach(c => { c.classList.remove("active"); c.setAttribute("aria-pressed", "false"); });
      card.classList.add("active");
      card.setAttribute("aria-pressed", "true");
      occasion = card.dataset.occasion;
      $("occasionMessage").textContent = OCCASIONS[occasion].message;
    });
  });

  // ---------- Upload ----------
  const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

  // Shrink photos so the wardrobe fits comfortably in localStorage.
  const compress = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, 600 / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#fff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  const guessCategory = name => {
    const n = name.toLowerCase();
    const hit = CATEGORY_HINTS.find(([, re]) => re.test(n));
    return hit ? hit[0] : "Top";
  };

  $("clothingUpload").addEventListener("change", async event => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    for (const file of files) {
      if (!ALLOWED.includes(file.type)) { toast(`${file.name}: please use JPG, PNG or WEBP.`); continue; }
      if (file.size > 5 * 1024 * 1024) { toast(`${file.name} is over 5 MB.`); continue; }
      try {
        const name = file.name.replace(/\.[^.]+$/, "");
        items.push({ id: uid(), name, category: guessCategory(name), image: await compress(file) });
      } catch { toast(`Couldn't read ${file.name}.`); }
    }
    if (!write(KEYS.items, items)) items.pop();
    renderWardrobe();
  });

  // ---------- Wardrobe ----------
  function renderWardrobe() {
    const grid = $("wardrobeGrid");
    grid.replaceChildren();
    $("clothingCount").textContent = `${items.length} ${items.length === 1 ? "item" : "items"}`;
    $("clearWardrobe").hidden = items.length === 0;

    if (!items.length) {
      const empty = el("div", "empty-wardrobe");
      empty.append(el("span", "", "👚"), el("p", "", "Your wardrobe is waiting!"),
        el("small", "", "Upload your clothes to see them here."));
      grid.append(empty);
      return;
    }

    items.forEach(item => {
      const card = el("div", "wardrobe-item");
      const img = el("img");
      img.src = item.image; img.alt = item.name;

      const remove = el("button", "remove-clothing", "×");
      remove.type = "button";
      remove.setAttribute("aria-label", `Remove ${item.name}`);
      remove.addEventListener("click", () => removeItem(item.id));

      const select = el("select");
      select.setAttribute("aria-label", `Category for ${item.name}`);
      CATEGORIES.forEach(c => {
        const o = el("option", "", c); o.value = c; o.selected = c === item.category; select.append(o);
      });
      select.addEventListener("change", () => { item.category = select.value; write(KEYS.items, items); });

      card.append(img, el("p", "", item.name), select, remove);
      grid.append(card);
    });
  }

  function removeItem(id) {
    items = items.filter(i => i.id !== id);
    looks = looks.filter(l => !l.ids.includes(id));
    write(KEYS.items, items); write(KEYS.looks, looks);
    renderWardrobe(); renderLooks();
  }

  $("clearWardrobe").addEventListener("click", () => {
    if (!confirm("Remove all clothes and saved looks?")) return;
    items = []; looks = []; current = null;
    write(KEYS.items, items); write(KEYS.looks, looks);
    $("outfitResult").replaceChildren();
    renderWardrobe(); renderLooks();
  });

  // ---------- Outfit generator ----------
  const pick = category => {
    const pool = items.filter(i => i.category === category);
    return pool[Math.floor(Math.random() * pool.length)];
  };
  const randomOf = list => list[Math.floor(Math.random() * list.length)];

  function buildLook() {
    const dress = pick("Dress"), top = pick("Top"), bottom = pick("Bottom");
    let base;
    if (dress && (!(top && bottom) || Math.random() < 0.5)) base = [dress];
    else if (top && bottom) base = [top, bottom];
    else return null;
    const extras = ["Outerwear", "Shoes", "Accessory"]
      .filter(c => !OCCASIONS[occasion].skip.includes(c)).map(pick).filter(Boolean);
    return [...base, ...extras];
  }

  function piecesGrid(pieces) {
    const grid = el("div", "pieces");
    pieces.forEach(p => {
      const fig = el("figure"), img = el("img"), cap = el("figcaption");
      img.src = p.image; img.alt = p.name;
      cap.append(el("b", "", p.category), document.createTextNode(p.name));
      fig.append(img, cap); grid.append(fig);
    });
    return grid;
  }

  function showMessage(title, text) {
    $("outfitResult").replaceChildren(el("h3", "", title), el("p", "", text));
    $("outfitResult").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function generate() {
    if (!items.length) return showMessage("Your wardrobe awaits! 👗", "Upload at least one clothing image before generating your outfit.");
    if (!occasion) return showMessage("One little thing first! ✨", "Please select an occasion above, such as College, Party, Date Night, or Vacation.");
    const pieces = buildLook();
    if (!pieces) return showMessage("Almost there! 👚", "To build a full outfit, add a dress, or a top and a bottom. You can change an item's category under its photo.");

    current = { occasion, ids: pieces.map(p => p.id) };
    const box = $("outfitResult");
    const again = el("button", "ghost", "↻ Shuffle");
    const save = el("button", "", "♡ Save This Look");
    again.type = save.type = "button";
    again.addEventListener("click", generate);
    save.addEventListener("click", saveLook);
    const actions = el("div", "result-actions");
    actions.append(save, again);

    box.replaceChildren(el("h3", "", `Your ${occasion} Outfit ✨`),
      el("p", "tip", randomOf(OCCASIONS[occasion].tips)), piecesGrid(pieces), actions);
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  $("generateOutfit").addEventListener("click", generate);

  // ---------- Saved looks ----------
  function saveLook() {
    if (!current) return;
    const key = [...current.ids].sort().join();
    if (looks.some(l => l.occasion === current.occasion && [...l.ids].sort().join() === key)) return toast("You already saved this look.");
    looks.unshift({ id: uid(), occasion: current.occasion, ids: current.ids, savedAt: new Date().toISOString() });
    if (write(KEYS.looks, looks)) { toast("Look saved ♥"); renderLooks(); }
  }

  function renderLooks() {
    const grid = $("savedLooks");
    grid.replaceChildren();
    if (!looks.length) {
      grid.append(el("div", "empty-looks", "No saved looks yet. Generate an outfit and tap “Save This Look”."));
      return;
    }
    looks.forEach(look => {
      const pieces = look.ids.map(id => items.find(i => i.id === id)).filter(Boolean);
      const card = el("div", "look-card");
      const remove = el("button", "remove-clothing", "×");
      remove.type = "button";
      remove.setAttribute("aria-label", "Remove saved look");
      remove.addEventListener("click", () => {
        looks = looks.filter(l => l.id !== look.id);
        write(KEYS.looks, looks); renderLooks();
      });
      card.append(el("h4", "", `${look.occasion} look`),
        el("small", "", new Date(look.savedAt).toLocaleDateString()), piecesGrid(pieces), remove);
      grid.append(card);
    });
  }

  // ---------- Smooth in-page links ----------
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const id = link.getAttribute("href");
      const target = id === "#" ? document.body : document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  renderWardrobe();
  renderLooks();
});
