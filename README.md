# Config-Driven React UI

A config-driven React application built as part of a machine test assessment.
The UI structure, pages, components, content, and theming are all derived from a
centralized configuration instead of hardcoded JSX.

---

# Tech Stack
- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- React Context API

---

#  Core Concept

This application follows a **config-driven UI architecture**.

- Pages are defined in a configuration file
- Each page contains sections with a `type`
- A component resolver maps section types to reusable React components
- No page-specific JSX or conditional rendering is used

Adding a new page only requires updating the configuration file.

---


