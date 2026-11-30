import { htmlTopics } from "./topicsHtml";
import { cssTopics } from "./topicsCss";
import { jsTopics } from "./topicsJs";

export const topics = [...htmlTopics, ...cssTopics, ...jsTopics];
export const topicById = (id: string) => topics.find((t) => t.id === id)!;
export { flashcards } from "./cards";
export { quiz } from "./quiz";
export * from "./types";
