import mongoose from "mongoose";

const storySchema = new mongoose.Schema({
  name: String,
  age: Number,
  type: String,
  story: String,
  childName: String,
}, { timestamps: true });

export default mongoose.model("Story", storySchema);
