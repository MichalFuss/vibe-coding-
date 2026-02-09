# Project Context: Tehillim Reading Management System
You are an expert React developer. The goal is to build a high-fidelity UI/UX clone of a collaborative reading application.

## Tech Stack
- React (Functional Components)
- Tailwind CSS (for styling)
- Lucide-React (for icons)
- State Management: React Hooks (useState, useEffect)

## UI/UX Guidelines
- Follow the design of the reference site exactly.
- Use a clean, modern aesthetic with soft shadows and rounded corners (rounded-lg/xl).
- Layout: Top status dashboard, a middle section for choosing/drawing chapters, and a bottom list for active readings.

## Localization & Direction
- Language: All UI text must be in Hebrew.
- Direction: The application is Right-to-Left (RTL).
- CSS: Use Tailwind classes like `rtl` and ensure layouts handle RTL correctly (e.g., use `text-right`, `space-x-reverse`, etc.).

## Functional Requirements
1. Status Bar: Display progress (read/total), participants, and completion percentage.
2. Drawing Logic: 
   - "Draw Random Chapter" vs "Choose from List".
   - Confirm selection ("I took it") or redraw.
3. Reading List: 
   - Display active chapters.
   - "Finished" button: Updates global status and removes from list.
   - "View" button: Opens a side panel or modal to display the text of the chapter.
4. Data Persistence: Use localStorage to keep track of progress.

## Coding Standards
- Write clean, modular components.
- Use semantic HTML.
- Ensure responsive design.