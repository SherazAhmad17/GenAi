import Groq from "groq-sdk";
import dotenv from "dotenv";
import chalk from "chalk";

dotenv.config();

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
})

// console.log(groq)

async function myAi(){
  const res = await groq.chat.completions.create({
        model:"llama-3.1-8b-instant",
        messages:[
            {
                role:"system",
                content:"you are jarvis, a smart review grader. you have to anlyze the review and return the sentiement. classify it as positive, negative, or neutral. output must be single word."
            },
            {
                role:"user",
                content:`Review: This product is amazing! I love it so much.but it is a bit expensive.
                Sentiment:`
            }
        ]
    })
    console.log(chalk.blue("AI:", res.choices[0].message.content));
    
}

myAi();



// https://youtu.be/PdU6QYBXUDY?si=cgetqx-pI6dgk9br