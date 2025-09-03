# AI UI Playground

A frontend-only prototype of an AI interface inspired by leading AI platforms (OpenAI Playground, Hugging Face, etc.).  
Built with **Next.js (React + TypeScript)** and **Tailwind CSS**.

---

## Features
- Model Selector (dropdown to choose AI model).
- Prompt Editor (textarea with save/load templates).
- Parameters Panel (temperature, max tokens).
- Chat & Response Output area.
- Theme Toggle (light/dark mode).
- Copy & Download JSON actions.
- Responsive layout (mobile → desktop).
- Accessibility (ARIA labels, focus states, keyboard navigation).

---

## Tech Stack
- **Framework**: Next.js (React + TypeScript, Strict Mode)
- **Styling**: Tailwind CSS
- **Deployment**: Netlify / Vercel / GitHub Pages

---

## Research
Reviewed AI platforms:
1. **OpenAI Playground** → Strong model controls + response clarity.  
2. **Hugging Face Spaces** → Simplicity & fast prototyping.  
3. **Anthropic Claude** → Clean chat-first design.  
4. **Microsoft Copilot Lab** → Prompt templates for tasks.  

**Selected Features for Prototype:**
- Model Selector
- Prompt Templates
- Parameter Sliders
- Chat/Response
- Theme Toggle
- Copy/Download Actions

---

## Design

The mockup was created in **Figma** with the following mappings:

| Figma Element       | Tailwind Mapping |
|----------------------|------------------|
| Typography           | `font-inter`, `text-lg`, `font-bold`, `text-gray-900` |
| Buttons              | `bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2` |
| Inputs/Textareas     | `border border-gray-300 rounded-md p-2 w-full` |
| Sliders              | `w-full accent-blue-600` |
| Toggle Switch        | Custom component with conditional Tailwind classes |
| Layout/Grid          | `grid grid-cols-12 gap-4 p-6` |
| Cards                | `bg-white shadow-md rounded-xl p-4` |

---

## 📦 Installation & Setup  

npm install

Run locally:

npm run dev

Open in browser:

http://localhost:3000
