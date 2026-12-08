# CareQuential

CareQuential is a responsive support case dashboard for organizing customer questions, prioritizing follow-ups, and keeping track of resolutions. It is a beginner-friendly portfolio project built with fictional sample customers and cases; it does not connect to a real support system or use customer data.

## Features

- Create, edit, and delete support cases.
- Set each case to high, medium, or low priority and Open, Pending, or Resolved status.
- Search by subject, customer, or assignee and filter by status and priority.
- Add case notes, assign a team member, and choose a follow-up date.
- See open, pending, resolved, and high-priority counts on the dashboard.
- Save cases in your browser with `localStorage`.
- Use the dashboard on desktop, tablet, and mobile, with labeled controls and keyboard focus styles.

## Technologies

- React and JavaScript for reusable interface components and case state.
- Vite for local development and production builds.
- CSS for responsive layout and visual styling.
- Browser `localStorage` for local persistence.

## Get started

You will need Node.js 20.19+ (or 22.12+) and npm.

1. Clone or download this repository and open its project folder in a terminal.
2. Install the project packages:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).
5. To make and preview a production build, run `npm run build` and then `npm run preview`.

## A manageable way to explore the code

1. Start with `src/data/sampleCases.js` to see the fictional records and their fields.
2. Read `src/components/CaseList.jsx` and `src/components/StatCard.jsx` to see how repeated interface pieces are rendered.
3. Open `src/App.jsx` to follow the case state, dashboard counts, search/filter logic, and create/edit/delete actions.
4. Read `src/components/CaseForm.jsx` to see how a controlled form edits a case.
5. Check `src/utils/caseStorage.js` to see how cases are loaded and saved in the browser.
6. Adjust the styles in `src/App.css` and `src/index.css`, then resize the browser to check the responsive layout.

### Important functions

- `loadCases()` reads saved cases from `localStorage`; if nothing has been saved yet or browser storage cannot be read, it starts with the sample records.
- `saveCases(cases)` stores the current list as JSON. The app keeps working if storage is unavailable or full.
- `saveCase(formData)` in `src/App.jsx` either updates the selected case or adds a new one to the beginning of the list.
- `deleteCase(caseId)` asks for confirmation before removing a case.
- `updateField(event)` and `handleSubmit(event)` in `CaseForm.jsx` keep form input in React state and pass the completed case back to the app.

## Local data note

Cases are stored only in the current browser profile under the `carequential-cases` key. Clearing browser storage removes them. This demo has no login, server, or cross-device synchronization, so use fictional information only.
