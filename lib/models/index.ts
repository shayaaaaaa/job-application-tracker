//export all models created once index.ts is imported in the server.ts file
import "./board";
import "./column";
import "./job-application";

export { default as Board } from "./board";
export { default as Column } from "./column";
export { default as JobApplication } from "./job-application";