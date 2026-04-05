// const { GoogleGenAI } = require("@google/genai");

// const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// async function generateResponse(content) {
//     const response = await ai.models.generateContent({
//         model: "gemini-2.0-flash",
//         contents: content
//     });
//     return response.text;
// }

// module.exports = { generateResponse };


const Groq = require("groq-sdk");

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// async function generateResponse(content) {
//   try {
//     const response = await groq.chat.completions.create({
//       model: "llama-3.3-70b-versatile",
//       messages: [
//         { role: "user", content: content }
//       ],
//       temperature: 0.7,
//     });
//     return response.choices[0].message.content;
//   } catch (error) {
//     console.error("Groq API error:", error);
//     throw new Error("Failed to generate AI response: " + error.message);
//   }
//}

 
async function generateResponse(input) {
  try {
    // If input is a string, wrap it; if array, use directly
    const messages = Array.isArray(input)
      ? input
      : [{ role: 'user', content: input }];

    const response = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages,
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error('Groq API error:', error);
    throw new Error('Failed to generate AI response: ' + error.message);
  }
}

 





module.exports = { generateResponse };

 