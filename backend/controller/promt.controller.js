import { Groq } from 'groq-sdk';
import { Promt } from "../model/promt.model.js";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY, // Make sure this is in your `.env`
});

export const sendPromt = async (req, res) => {
  const { content } = req.body;
  const userId = req.userId;

  if (!content || content.trim() === "") {
    return res.status(400).json({ errors: "Prompt content is required." });
  }

  try {
    // Save user prompt
    await Promt.create({
      userId,
      role: "user",
      content,
    });

    // Send to Groq
    const completion = await groq.chat.completions.create({
      messages: [{ role: "user", content }],
      model: "deepseek-r1-distill-llama-70b", // ✅ Replace with your Groq-supported model
      temperature: 0.6,
      max_completion_tokens: 4096,
      top_p: 0.95,
    });

    const aiContent = completion.choices[0].message.content;

    // Save assistant reply
    await Promt.create({
      userId,
      role: "assistant",
      content: aiContent,
    });

    return res.status(201).json({ reply: aiContent });
  } catch (error) {
    console.error("Error in Groq prompt handler:", error);
    return res.status(500).json({ error: "Something went wrong while processing the response." });
  }
};
