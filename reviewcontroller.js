const Review = require("../models/review");

exports.addReview = async (req, res) => {
  const { bookId, rating, comment } = req.body;
  try {
    const review = await Review.create({ user: req.user.id, book: bookId, rating, comment });
    res.json(review);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getReviews = async (req, res) => {
  const { bookId } = req.params;
  try {
    const reviews = await Review.find({ book: bookId }).populate("user", "name");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
