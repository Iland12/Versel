import mongoose from "mongoose";

let conn = null;

export default async function handler(req, res) {
  if (!conn) {
    conn = await mongoose.createConnection(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 5000,
    });
  }

  const FeedbackSchema = new mongoose.Schema({
    name: String,
    message: String,
    date: { type: Date, default: Date.now },
  });

  const Feedback =
    conn.models.Feedback || conn.model("Feedback", FeedbackSchema);

  if (req.method === "POST") {
    const fb = new Feedback(req.body);
    await fb.save();
    return res.json({ success: true });
  }

  if (req.method === "GET") {
    const list = await Feedback.find().sort({ date: -1 });
    return res.json(list);
  }

  res.status(405).end();
}
