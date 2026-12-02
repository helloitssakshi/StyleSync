// StyleSync - static data (occasions, categories, styling tips)
const CATEGORIES = ["Top", "Bottom", "Dress", "Outerwear", "Shoes", "Accessory"];

const OCCASIONS = {
  "College": {
    message: "College mode activated! Let's find a comfortable, effortlessly cool look.",
    tips: ["Keep it comfy: you'll be moving all day.", "Layer up so you can adapt to a cold classroom.", "Add one fun accessory to make it yours."],
    skip: []
  },
  "Party": {
    message: "Party plans? Let's put together a look that makes you feel amazing.",
    tips: ["Pick one statement piece and keep the rest simple.", "Shoes you can dance in beat shoes that just look good.", "Bold accessories do the heavy lifting."],
    skip: []
  },
  "Date Night": {
    message: "Date-night energy! Let's find an outfit that feels like you.",
    tips: ["Choose what makes you feel confident, not what you think they'll like.", "Soft textures and flattering fits work every time.", "A small, thoughtful accessory finishes it."],
    skip: []
  },
  "Vacation": {
    message: "Vacation mode on! Let's plan some photo-worthy outfits.",
    tips: ["Breathable fabrics and comfy shoes are non-negotiable.", "Mix-and-match pieces pack the lightest.", "Sunglasses and a bag take any outfit from beach to dinner."],
    skip: ["Outerwear"]
  }
};

// Guess a category from the file name so users rarely need to change it.
const CATEGORY_HINTS = [
  ["Dress", /dress|gown|jumpsuit|saree|kurti/],
  ["Bottom", /jean|pant|trouser|skirt|short|legging|palazzo/],
  ["Outerwear", /jacket|coat|blazer|hoodie|cardigan|sweater|shrug/],
  ["Shoes", /shoe|sneaker|boot|heel|sandal|loafer|flat/],
  ["Accessory", /bag|belt|watch|scarf|hat|cap|jewel|necklace|earring|glasses/]
];
