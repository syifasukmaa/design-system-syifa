import { mount } from "svelte";
import "./tailwind/syifa.css";
import "./documentation.css";
import App from "./App.svelte";

const app = mount(App, {
  target: document.getElementById("app"),
});

export default app;
