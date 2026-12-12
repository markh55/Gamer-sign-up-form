# Gamer-sign-up-form

## About

### Frontend Mentor Challenge - [Gamer Sign-Up Form](https://www.frontendmentor.io/challenges/gamer-sign-up-form)

## About The Project

This project involves building a sign-up form for NEONCORE, a competitive gaming network, based on the supplied Frontend Mentor design.

The main focus is on creating a fully functional form with validation, password strength checking, show and hide password controls, and loading and success states.

The form will also focus on accessibility, making sure it can be used with a keyboard and that inputs, errors and messages are accessible to screen readers.

The layout will be responsive across different screen sizes, with appropriate hover and focus states for interactive elements.

As there is no backend, form submission will be simulated using a short delay before displaying a success message.

## Tech Stack

- React
- Vite
- TypeScript
- CSS
- React Router

## Project Setup

- Created React app using Vite and TypeScript.
- Installed React Router.
- Set up `Router.tsx` and `BrowserRouter`.
- Created base folder structure inside `src`:
  - components
  - pages
  - hooks
  - styles
  - utils
- Created `Home.tsx` inside pages.
- Created `global.css` inside styles.
- Installed and configured development tools.
- Set up the initial README.

## Design reference

### Desktop
<img width="1178" height="740" alt="Screenshot 2026-12-12 at 21 01 03" src="https://github.com/user-attachments/assets/8faf06a3-4f3c-4893-b7dc-0712b560e6e3" />

### Tablet / medium size screen
<img width="516" height="741" alt="Screenshot 2026-12-12 at 21 01 33" src="https://github.com/user-attachments/assets/85f08fcc-8a11-4a6c-8c3a-7988a9dca42b" />

### Mobile
<img width="249" height="711" alt="Screenshot 2026-12-12 at 21 01 48" src="https://github.com/user-attachments/assets/b5727d79-29c2-4f54-8649-060899c8160f" />

## Project Status

The mobile, tablet and desktop layouts are now complete, with responsive styling implemented across all three screen sizes.

I followed a **mobile-first approach**, working from mobile to tablet and then desktop. I find this approach more practical because it's easier to scale components and layouts up for larger screens than to adapt a desktop layout down for smaller devices.

On desktop, the page uses a two-column split: the heading, operator ID and progress checklist sit on the left, with the sign-up form card on the right.

Next up is the form functionality: validation, loading and success states, and accessibility improvements.
