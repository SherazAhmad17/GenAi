import Groq from "groq-sdk";
import dotenv from "dotenv";
import { tavily } from "@tavily/core";

dotenv.config();

const tvly = tavily({ apiKey: process.env.TAVILY_SECRET });

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function main() {

  const messages = [
      {
        role: "system",
        content: `You are a smart personal assistant who answers the asked questions.
        You have access to following tools:
        1. webSearch({query}: {query: string}) //Search the latest information and realtime data on the internet.`,
      },
      {
        role: "user",
        content: "when was iphone 16 launched?", //what is the current weather in gilgit?
      },
    ]

  const res = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    temperature: 0,

    messages: messages,
    tools: [
      {
        type: "function",
        function: {
          name: "webSearch",
          description:
            "Search the latest information and realtime data on the internet.",
          parameters: {
            type: "object",
            properties: {
              query: {
                type: "string",
                description: "The search query to look up on the web.",
              },
            },
            required: ["query"],
          },
        },
      },
    ],
    tool_choice: "auto",
  });


  // console.log(res.choices[0].message.tool_calls);
  // console.log(res.choices[0].message);
  // console.log(JSON.stringify(res.choices[0].message, null, 2));

  messages.push(res.choices[0].message);

  const toolCaling = res.choices[0].message.tool_calls;

  if (!toolCaling) {
    return console.log(res.choices[0].message.content);
  }

  for (const tool of toolCaling) {
    // console.log("tools", tool);
    const toolName = tool.function.name;
    const toolArgs = tool.function.arguments;

    if (toolName === "webSearch") {
      const result = await webSearch(JSON.parse(toolArgs));
      console.log("result", result);

      messages.push({
        tool_call_id: tool.id,
        role: "tool",
        name: toolName,
        content: result,
      })
    }
  }

    const res2 = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",

    temperature: 0,

    messages: messages,
    tools: [
      {
        type: "function",
        function: {
          name: "webSearch",
          description:
            "Search the latest information and realtime data on the internet.",
          parameters: {
            type: "object",
            properties: {
              query: {
                type: "string",
                description: "The search query to look up on the web.",
              },
            },
            required: ["query"],
          },
        },
      },
    ],
    tool_choice: "none",
  });
  console.log(JSON.stringify(res2.choices[0].message, null,2),"this is res 2")
}
main();

async function webSearch({ query }) {
  console.log("serching the web......");
  const response = await tvly.search(query);

  console.log(response, "this is response from web serach")

  const finalResult = response.results
    .map((result) => result.content)
    .join("\n\n");

  return finalResult;
}
