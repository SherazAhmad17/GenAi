import dotenv from "dotenv"
import Groq from "groq-sdk";

dotenv.config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
})


async function main() {
    const responce = await groq.chat.completions.create({
        model: "llama-3.1-8b-instant",

        //STRUCTURED OUTPUT
        response_format: {
            type: "json_object"    // idar haam res ko controle kar rhaa hay json form may output dena
        },

        // LLM SETTINGS
        temperature: 0, // temprature 0 means kay modle more focused and deterministic
        // top_p: 1, // yaa alternaive hay temperature kay
        // stop: "",  // yhaa koie keyword se response ko stop kar sakte hain
        // max_completion_tokens: 1000, // yaa maximum tokens jo model generate kar sakta hay one response may
        // frequency_penalty: 0, // ya check karta hay kay kia aik hi word repeat ho raha hay tou us ko kam kar deta hay
        // presence_penalty: 0, // yaa be frequcey jasaa kaam kartaa hay


        messages: [
            {
                role: "system",
                content: `You are an interview grader assistant. Your task is to generate candidate evaluation score. Output must be following JSON structure:
        {
                "confidence": number (1-10 scale),
                "accuracy": number (1-10 scale),
                "pass": boolean (true or false)
        }
        The response must:
            1. Include ALL fields shown above
            2. Use only the exact field names shown
            3. Follow the exact data types specified
            4. Contain ONLY the JSON object and nothing else`

        },
        {
            role: "user",
            content: `Q: What does === do in JavaScript?
    A: It checks strict equality-both value and type must match.

    Q: How do you create a promise that resolves after 1 second?
    A: const p = new Promise(r => setTimeout(r, 1000));

    Q: What is hoisting?
    A: JavaScript moves declarations (but not initializations) to the top of their scope before code runs.

    Q: Why use let instead of var?
    A: let is block-scoped, avoiding the function-scope quirks and re-declaration issues of var.`
        }
    ]
    })

    console.log(responce.choices[0].message.content)
}

main();
