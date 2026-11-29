# Express.js Form Project

A beginner-friendly Node.js project using Express.js that demonstrates form handling, server-side validation, and static file serving.

## Description

This project shows how to create a simple web form with Express.js. It includes:

- An HTML form with client-side validation
- Server-side validation for all form fields
- Success and error response pages
- Navigation between Home, About, and Contact pages
- Clean, responsive styling with CSS

## Requirements

- Node.js (version 14 or higher)
- npm (comes with Node.js)
- Express.js (installed via npm)

## How to Install Dependencies

Run the following command in the project folder:

```bash
npm install
```

This will install Express.js and create the `node_modules` folder.

## Sessions and Cookies

- `express-session` stores page visits and successful form submissions on the server for the current browser session. The session cookie is `HttpOnly`, uses `SameSite=Lax`, and expires after 30 minutes.
- Select **Remember my name** on the form to save the submitted name in an `HttpOnly` cookie for 7 days. The name is prefilled on your next visit. Leaving it unchecked removes the saved name cookie.
- For local learning, the session uses Express's in-memory store and a development-only secret fallback. Before deploying, set a strong `SESSION_SECRET`, enable HTTPS, and configure a persistent session store.

## How to Run the Project

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Open your browser and visit:
   ```
   http://localhost:3000
   ```

The server runs on port 3000 by default. You can set a custom port using the `PORT` environment variable:

```bash
PORT=5000 npm start
```

## Available Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/` | GET | Home page with the contact form |
| `/about` | GET | About page with project information |
| `/contact` | GET | Contact page with link to the form |
| `/submit` | POST | Form submission endpoint with validation |

## Form Validation Rules

All fields are required. The server validates the following:

### Full Name
- Must exist
- Must contain at least 3 characters
- Must not contain only spaces

### Email
- Must exist
- Must have a valid email format (e.g., user@example.com)

### Age
- Must exist
- Must be a valid number
- Must be between 18 and 100

### Message
- Must exist
- Must contain at least 10 characters
- Must not contain only spaces

## Example Valid Form Data

```text
Full Name: John Doe
Email: john.doe@example.com
Age: 25
Message: This is a test message with enough characters.
```

## Example Invalid Form Data

```text
Full Name: Jo              (too short - less than 3 characters)
Email: not-an-email          (invalid email format)
Age: 15                      (below minimum of 18)
Message: Hi                  (too short - less than 10 characters)
```

## Project Structure

```
project-folder/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   └── style.css
└── views/
    ├── success.html
    └── error.html
```

## Notes

- No database is used - form data is processed in memory only
- No external frameworks beyond Express.js are required
- The server handles errors gracefully and will not crash on invalid input
- All text fields are trimmed before validation
- Submitted values are displayed on the error page (excluding sensitive data)
