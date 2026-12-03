import { StateGraph, START, END } from "@langchain/langgraph";
import { createAgent, AIMessage, HumanMessage } from "langchain";
import readline from "readline";
import * as z from "zod";

const graph = new StateGraph(
  z.object({
    messages: z.array(z.any()),
  }),
)
  .addNode("LLMs")
  .addEdge(START, "LLMs")
  .addEdge("LLMs", END)
  .compile();

export default async function initGraph() {
  while (true) {
    const userInput = await readline.question("[User]: ");
    
  }
}
