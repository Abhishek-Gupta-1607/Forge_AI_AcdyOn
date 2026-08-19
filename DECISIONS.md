# Decisions

### 1. Why this ingestion strategy over the obvious alternative you rejected?
*(Adapted for Frontend: Why this tech stack over the obvious alternative?)*

I chose React + Vite with Tailwind CSS over a heavier meta-framework like Next.js or a state management library like Redux. The primary alternative rejected was a full Next.js application with complex server-side logic and a dedicated backend for the AI simulation. Since the core requirement of this challenge is to build a beautiful, responsive frontend landing page, React + Vite provides the fastest, leanest development experience without unnecessary boilerplate. Tailwind CSS enables rapid, consistent styling for a premium aesthetic without the overhead of custom CSS modules or heavy UI component libraries.

### 2. One trade-off you made under the time limit

The AI architecture generation is simulated in the frontend rather than connected to a real AI model. This keeps the submission focused on the requested frontend experience. With another week, I would connect the interface to a real AI service via a lightweight backend (like FastAPI or Node), add persistence, authentication, and real project generation capabilities.

### 3. Where did you use AI tools?

AI was used during the development of this project for:
- Initial UI component scaffolding and layout ideas.
- Brainstorming copy and micro-interactions.
- Debugging styling consistency and responsiveness issues.
- Generating the required boilerplate structure.

The final implementation, including the interactive demo state logic, responsiveness tweaks, and visual polish, was manually reviewed, structured, tested, and modified to ensure high code quality and simple, explainable logic.
