# Baby Step

Baby Step is a calm, warm Hebrew (RTL) website for new parents, following their baby's
development week by week. It is a static front-end prototype built with React and Vite:
all content is placeholder data, with no backend, API or real login. The visual design
follows [DESIGN.md](DESIGN.md) and the web screens in the [stitch](stitch/) folder.

## Pages

| Page | URL | Description |
| --- | --- | --- |
| LandingPage | `/` | Welcome screen with the Baby Step logo and Apple/Google sign-in buttons |
| WelcomeQuestionsPage | `/welcome-questions` | Onboarding form: who is using the app, names, child's gender and birth date |
| HomePage | `/home` | The content feed: growth spurts, what to expect this week, daily tips and recipes, filtered by category chips |
| ChatPage | `/chat` | Chat with Baby Step: question and answer bubbles with suggested questions |

Navigation: the sign-in buttons lead to the onboarding form, "המשך" leads to the home
feed, "שאלי את Baby Step" opens the chat, and the chat's back button returns home.

## Running the project

```bash
npm install
npm run dev
```

Then open http://localhost:5173/ in a browser.

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Project structure

- `src/components/` — one folder per component, each with a `.jsx` and a `.css` file
- `src/pages/` — the four pages
- `src/styles/globals.css` — all design tokens (colors, typography, spacing, sizes) as CSS variables
- `stitch/` — the reference design screens
