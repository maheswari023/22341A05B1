# React URL Shortener Web App

A **client-side URL shortener** built with React that allows users to shorten long URLs, track clicks, and view analytics. The project uses **localStorage** for persistence, making it fully functional without a backend.

---

## Features

- **URL Shortening**
  - Input a long URL and generate a unique short URL.
  - Shortened URLs are displayed in a list.

- **Analytics Dashboard**
  - Track number of clicks per short URL.
  - View timestamp of creation.
  - Optional: display top or most visited URLs.

- **Copy & Redirect**
  - Copy shortened URLs to clipboard.
  - Redirect to the original URL when the short URL is accessed.

- **Persistence**
  - All URLs and analytics are stored in **localStorage**, preserving data across sessions.

---

## Tech Stack

- **React** – Frontend library for building UI.
- **React Router** – For handling URL redirects.
- **Tailwind CSS** (optional) – For modern UI styling.
- **localStorage** – Client-side persistence.
- **uuid** or custom hash function – Generating unique short URLs.

---

## Project Structure

