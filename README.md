Notes App – Frontend Assignment

_Project Overview_
A React-based Notes application developed to demonstrate fundamental frontend engineering principles, including component-based architecture, controlled state management using React hooks, and explicit handling of key UI states.

_How to Run the Project_
Requirements
Node.js v18+
npm

Setup and Execution
npm install
npm run dev

The application will be available at the local development URL provided in the terminal.

_Component Breakdown_

App
Container component responsible for application-level state management and business logic.

NoteForm
Manages controlled form inputs and performs inline validation before creating new notes.

NoteList
Handles conditional rendering of loading, empty, and populated states.

NoteItem
Stateless presentational component for rendering individual notes and triggering delete actions.

Loader
Dedicated component for indicating simulated asynchronous loading.

EmptyState
Displays a fallback message when no notes are present.

_State Explanation_

All shared state is lifted to the App component to maintain a single source of truth.
State updates occur via useState, while useEffect is used exclusively to simulate an initial loading phase.
Data flows unidirectionally through props, and child components communicate changes via callback functions.
Local UI state, such as form validation errors, is scoped to the NoteForm component.

_Assumptions and Limitations_

No backend services or persistent storage are implemented.

External state management libraries and side-effect abstractions are intentionally avoided.

The application prioritizes functional correctness and clarity over advanced styling or animations.

_Producer’s Note_

This implementation was deliberately scoped to meet the assignment requirements without overengineering.
Design decisions favor predictability, maintainability, and clear communication of intent.
