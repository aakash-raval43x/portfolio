# CLAUDE.md - Portfolio Project Guide

## Overview
This repository contains the developer portfolio for **Raval Aakash**, built as a responsive Single Page Application (SPA) using **React 19** and **Vite**.

## Development Commands
- **Start Development Server**: `npm run dev`
- **Build Production Bundle**: `npm run build`
- **Preview Production Build**: `npm run preview`
- **Lint Code**: `npm run lint`

## Project Structure
- `index.html`: Entry HTML shell with font definitions (Syne & Manrope).
- `src/main.jsx`: React application entry point.
- `src/App.jsx`: Main application controller assembling page sections and managing the `IntersectionObserver` scroll-reveal animations.
- `src/App.css` & `src/index.css`: Custom CSS containing dark atmosphere styling, glassmorphism UI elements, keyframe animations, and responsive breakpoints.
- `src/data/portfolio.js`: Centralized data module holding profile details, skills, education history, internship experience, projects, and contact details.
- `src/components/`: Modular functional UI components (`Header`, `HeroSection`, `TypewriterText`, `Section`, `ProjectCard`, `SkillCard`, `EducationItem`, `ContactItem`).

## Code & Architecture Guidelines
- **Data Isolation**: Store portfolio data updates in `src/data/portfolio.js` rather than hardcoding text in JSX components.
- **Component Style**: Use functional React components with ES module imports/exports (`.jsx` file extensions).
- **Documentation**: Include JSDoc comment blocks above component definitions.
- **CSS Naming**: Follow BEM-style CSS class naming (`.card`, `.card__header`, `.card--tint`).
- **Linting**: Ensure code passes `npm run lint` before committing changes.
