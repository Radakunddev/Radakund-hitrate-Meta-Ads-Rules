import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// SITE_BASE is the folder the site is served from, such as "/playbook/".
export default defineConfig({ base: process.env.SITE_BASE ?? "/", plugins: [react()] });
