import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./db.js";
import Story from "./Story.js";
import axios from "axios";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate-story", async (req, res) => {
  try {
    const { name, age, type, childName, language } = req.body;


    let prompt = "";

      if (language === "English") {
  prompt = `
      Write a completely NEW and UNIQUE ${type} fantasy story for a child aged ${age}.
      The hero's name is ${name}.
      Never repeat any previous story, plot, or events.
      The story must include magical or imaginative elements.
      Make it short, original, and child-friendly.
      `;
      } 
      else if (language === "Somali") {
  prompt = `
      Write a completely NEW and UNIQUE ${type} fantasy story for a child aged ${age}.
      The hero's name is ${name}.
      Never repeat any previous story.
      Include magical and imaginative elements.
      Make it short, original, and child-friendly.
      IMPORTANT: The final story MUST be written ONLY in Somali language.
      Do NOT include any English words in the output.
      `;
      }      
      else if (language === "Arabic") {
        prompt = `
اكتب قصة       ${type} خيالية جديدة تمامًا ومختلفة كليًا عن أي قصة سابقة.
      عمر الطفل ${age} سنوات، واسم بطل القصة هو ${name}.
      يُمنع تكرار أي أحداث أو أفكار سابقة.
      يجب أن تحتوي القصة على عناصر سحرية وخيالية.
      اجعل القصة قصيرة، أصلية، ومناسبة للأطفال.
      `;
      }


    const aiResponse = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_KEY}`,
        },
      }
    );

    const storyText = aiResponse.data.choices[0].message.content;

    const newStory = new Story({
      name,
      age,
      type,
      story: storyText,
      childName,
      language,
    });

    await newStory.save();

    res.json({ story: storyText });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error generating story" });
  }
});

app.get("/stories/:childName", async (req, res) => {
  try {
    const { childName } = req.params;
    const stories = await Story.find({ childName }).sort({ createdAt: -1 });
    res.json(stories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error fetching stories" });
  }
});

app.delete("/stories/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await Story.findByIdAndDelete(id);

    res.json({ message: "Story deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error deleting story" });
  }
});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
