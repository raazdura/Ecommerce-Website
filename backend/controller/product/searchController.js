const productModel = require("../../models/productModel")

const searchProducts = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);
    console.log(q)

    const allProducts = await productModel.find();

    const results = allProducts.map(p => {
      const text = `${p.productName} ${p.category} ${p.description} ${p.brandName}`.toLowerCase();
      const words = q.toLowerCase().split(' ');

      let matchScore = 0;

      words.forEach(word => {
        if (p.productName.toLowerCase().includes(word)) matchScore += 3;
        if (p.category.toLowerCase().includes(word)) matchScore += 2;
        if (p.brandName.toLowerCase().includes(word)) matchScore += 1;
        if (p.description.toLowerCase().includes(word)) matchScore += 1;
      });

      const popularityBoost = p.views ? p.views * 0.01 : 0;
      const ratingBoost = p.rating ? p.rating * 0.5 : 0;

      return { product: p, score: matchScore + popularityBoost + ratingBoost };
    });

    const sorted = results.sort((a, b) => b.score - a.score).map(r => r.product);
    res.json(sorted.slice(0, 20)); // top 20 results
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Search failed' });
  }
};

module.exports = searchProducts