
require("dotenv").config({ path: __dirname + "/.env" });

const connectDB = require("./config/db");
const Product = require("./models/Product");

const imageMap = {
  "Minimal Leather Watch": "/images/watch.jpg",
  "Wireless Noise-Cancelling Headphones": "/images/headphone.jpg",
  "Ceramic Pour-Over Coffee Set": "/images/coffee.jpg",
  "Merino Wool Beanie": "/images/wool_beanie.jpg",
  "Leather Wallet": "/images/leather_wallet.jpg",
  "Ceramic Coffee Mug": "/images/coffee_mug.jpg",
  "Sunglasses": "/images/sunglasses.jpg",
  "Running Shoes": "/images/running_shoes.jpg",
  "Wireless Charging Pad": "/images/charging_pad.jpg",
  "Scented Candle Set": "/images/scented_candle.jpg",
};

const updateProductImages = async () => {
  try {
    await connectDB();

    for (const [name, image] of Object.entries(imageMap)) {
      const result = await Product.updateMany(
        { name },
        { $set: { image } }
      );

      console.log(`${name}: ${result.modifiedCount} updated`);
    }

    console.log("Product image paths updated successfully.");
    process.exit(0);
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
};

updateProductImages();
