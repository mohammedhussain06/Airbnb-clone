const mongoose = require("mongoose");
const Review = require("./review.js");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true, // ✅ corrected from `require` to `required`
  },
  description: String,
  image: {
    filename: {
      type: String,
      default: "listingimage",
    },
    url: {
      type: String,
      default:
        "https://plus.unsplash.com/premium_photo-1681255760827-20010777a725?q=80&w=1032&auto=format&fit=crop",
      set: (v) =>
        v === ""
          ? "https://plus.unsplash.com/premium_photo-1681255760827-20010777a725?q=80&w=1032&auto=format&fit=crop"
          : v,
    },
  },
  price: Number,
  location: String,
  country: String,
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    },
  ],
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
