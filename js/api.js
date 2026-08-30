/* =========================================
   KRISHNA HONDA LIVE GOOGLE SHEETS API
========================================= */

const API_URL =
"https://script.google.com/macros/s/AKfycbzjjgXOS57wnseY8bd5EY8oby40je6OmXMWo6Z1VaUon7T-hMPeWcBSdl2v0npqF5XW/exec";

async function fetchHondaDatabase() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    // Group variants by bike name
    const grouped = {};

    data.forEach((row) => {
      const name = row.name.trim();

      if (!grouped[name]) {
        grouped[name] = {
          id: row.id,
          name,
          category: row.category,
          badge: row.badge,
          image: row.image,
          price: Number(row.price),
          engine: row.engine,
          mileage: row.mileage,
          colors: row.colors
            ? row.colors.split(",").map(c => c.trim())
            : [],
          variants: []
        };
      }

      grouped[name].variants.push({
        name: row.variant,
        price: Number(row.price)
      });

      // Lowest price becomes "Starts from"
      if (Number(row.price) < grouped[name].price) {
        grouped[name].price = Number(row.price);
      }
    });

    return Object.values(grouped);

  } catch (err) {
    console.error("Database Error:", err);
    return [];
  }
}