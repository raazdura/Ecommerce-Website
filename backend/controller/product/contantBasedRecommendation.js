const productModel = require("../../models/productModel")

// Function to compute cosine similarity between two vectors
const cosineSimilarity = (vecA, vecB) => {
  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const magnitudeA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const magnitudeB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
  return magnitudeA && magnitudeB ? dotProduct / (magnitudeA * magnitudeB) : 0;
};

const getSimilarProducts = async (req, res) => {
  try {
    const { productId } = req.params;
    const product = await productModel.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    const allProducts = await productModel.find({ _id: { $ne: productId } });

    // Encode product features as vectors
    const encode = (p) => [
      p.category === product.category ? 1 : 0,
      p.brandName === product.brandName ? 1 : 0,
      Math.abs(p.price - product.price) / product.price < 0.2 ? 1 : 0, // within 20% price range
    //   p.tags.filter(tag => product.tags.includes(tag)).length / (p.tags.length || 1)
    ];

    // Calculate similarity scores
    const similarities = allProducts.map(p => ({
      product: p,
      similarity: cosineSimilarity(encode(p), encode(product))
    }));

    console.log(similarities)

    // Sort by similarity descending and return top 5
    const recommendations = similarities
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 5)
      .map(s => s.product);

    res.json(recommendations);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error generating recommendations' });
  }
};
module.exports = getSimilarProducts