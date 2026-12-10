# CaseQuential

CaseQuential is a responsive support case dashboard for organizing customer questions, prioritizing follow-ups, and keeping track of resolutions. It is a beginner-friendly portfolio project built with fictional sample customers and cases; it does not connect to a real support system or use customer data.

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

Cases are stored only in the current browser profile under the `casequential-cases` key. Existing cases saved under the previous `carequential-cases` key are kept when you upgrade. Clearing browser storage removes them. This demo has no login, server, or cross-device synchronization, so use fictional information only.

---

## GitHub Skills exercise completion

<div align="center">

# 🎉 Congratulations iniobongeduok-aiswe! 🎉

<img src="https://octodex.github.com/images/welcometocat.png" height="200px" />

### 🌟 You've successfully completed the exercise! 🌟

## 🚀 Share Your Success!

**Show off your new skills and inspire others!**

<a href="https://twitter.com/intent/tweet?text=I%20just%20completed%20the%20%22Introduction%20to%20GitHub%22%20GitHub%20Skills%20hands-on%20exercise!%20%F0%9F%8E%89%0A%0Ahttps%3A%2F%2Fgithub.com%2Finiobongeduok-aiswe%2Fskills-introduction-to-github%0A%0A%23GitHubSkills%20%23OpenSource%20%23GitHubLearn" target="_blank" rel="noopener noreferrer">
  <img src="https://img.shields.io/badge/Share%20on%20X-1da1f2?style=for-the-badge&logo=x&logoColor=white" alt="Share on X" />
</a>
<a href="https://bsky.app/intent/compose?text=I%20just%20completed%20the%20%22Introduction%20to%20GitHub%22%20GitHub%20Skills%20hands-on%20exercise!%20%F0%9F%8E%89%0A%0Ahttps%3A%2F%2Fgithub.com%2Finiobongeduok-aiswe%2Fskills-introduction-to-github%0A%0A%23GitHubSkills%20%23OpenSource%20%23GitHubLearn" target="_blank" rel="noopener noreferrer">
  <img src="https://img.shields.io/badge/Share%20on%20Bluesky-0085ff?style=for-the-badge&logo=bluesky&logoColor=white" alt="Share on Bluesky" />
</a>
<a href="https://www.linkedin.com/feed/?shareActive=true&text=I%20just%20completed%20the%20%22Introduction%20to%20GitHub%22%20GitHub%20Skills%20hands-on%20exercise!%20%F0%9F%8E%89%0A%0Ahttps%3A%2F%2Fgithub.com%2Finiobongeduok-aiswe%2Fskills-introduction-to-github%0A%0A%23GitHubSkills%20%23OpenSource%20%23GitHubLearn" target="_blank" rel="noopener noreferrer">
  <img src="https://img.shields.io/badge/Share%20on%20LinkedIn-0077b5?style=for-the-badge&logo=linkedin&logoColor=white" alt="Share on LinkedIn" />
</a>

### 🎯 What's Next?

**Keep the momentum going!**

[![](https://img.shields.io/badge/Return%20to%20Exercise-%E2%86%92-1f883d?style=for-the-badge&logo=github&labelColor=197935)](https://github.com/iniobongeduok-aiswe/skills-introduction-to-github/issues/2)
[![GitHub Skills](https://img.shields.io/badge/Explore%20GitHub%20Skills-000000?style=for-the-badge&logo=github&logoColor=white)](https://learn.github.com/skills))

*There's no better way to learn than building things!* 🚀

</div>

---

&copy; 2025 GitHub &bull; [Code of Conduct](https://www.contributor-covenant.org/version/2/1/code_of_conduct/code_of_conduct.md) &bull; [MIT License](https://gh.io/mit)
