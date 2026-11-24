const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.get('/about', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>About - Express Form Project</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="container">
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <h1>About Page</h1>
        <p>This is the About page of our Express.js form project.</p>
        <p>This project demonstrates how to create a simple web form with Express.js, including server-side validation and static file serving.</p>
        <a href="/" class="back-link">← Back to Home</a>
      </div>
    </body>
    </html>
  `);
});

app.get('/contact', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Contact - Express Form Project</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="container">
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <h1>Contact Page</h1>
        <p>Please visit our <a href="/">home page</a> to fill out the contact form.</p>
        <p>You can reach us via the form on the home page for any inquiries.</p>
        <a href="/" class="back-link">← Back to Home</a>
      </div>
    </body>
    </html>
  `);
});
app.post('/submit', (req, res) => {
  try {
    const fullName = req.body.fullName;
    const email = req.body.email;
    const age = req.body.age;
    const message = req.body.message;
    const errors = [];
    if (!fullName || typeof fullName !== 'string') {
      errors.push({
        field: 'fullName',
        message: 'Full name is required.',
        value: fullName
      });
    } else {
      const trimmedName = fullName.trim();
      if (trimmedName.length === 0) {
        errors.push({
          field: 'fullName',
          message: 'Full name must not contain only spaces.',
          value: fullName
        });
      } else if (trimmedName.length < 3) {
        errors.push({
          field: 'fullName',
          message: 'Full name must contain at least 3 characters.',
          value: trimmedName
        });
      }
    }
    if (!email || typeof email !== 'string') {
      errors.push({
        field: 'email',
        message: 'Email is required.',
        value: email
      });
    } else {
      const trimmedEmail = email.trim();
      if (trimmedEmail.length === 0) {
        errors.push({
          field: 'email',
          message: 'Email must not contain only spaces.',
          value: email
        });
      } else if (!isValidEmail(trimmedEmail)) {
        errors.push({
          field: 'email',
          message: 'Please enter a valid email address.',
          value: trimmedEmail
        });
      }
    }
    if (!age && age !== 0) {
      errors.push({
        field: 'age',
        message: 'Age is required.',
        value: age
      });
    } else {
      const ageNum = Number(age);
      if (isNaN(ageNum)) {
        errors.push({
          field: 'age',
          message: 'Age must be a valid number.',
          value: age
        });
      } else if (ageNum < 18 || ageNum > 100) {
        errors.push({
          field: 'age',
          message: 'Age must be between 18 and 100.',
          value: age
        });
      }
    }
    if (!message || typeof message !== 'string') {
      errors.push({
        field: 'message',
        message: 'Message is required.',
        value: message
      });
    } else {
      const trimmedMessage = message.trim();
      if (trimmedMessage.length === 0) {
        errors.push({
          field: 'message',
          message: 'Message must not contain only spaces.',
          value: message
        });
      } else if (trimmedMessage.length < 10) {
        errors.push({
          field: 'message',
          message: 'Message must contain at least 10 characters.',
          value: trimmedMessage
        });
      }
    }
    if (errors.length > 0) {
      return res.status(400).send(generateErrorPage(errors));
    }
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const ageNum = Number(age);
    const trimmedMessage = message.trim();
    return res.send(generateSuccessPage(trimmedName, trimmedEmail, ageNum, trimmedMessage));
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Server Error</title>
        <link rel="stylesheet" href="/style.css">
      </head>
      <body>
        <div class="container error-container">
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </nav>
          <h1>Server Error</h1>
          <p>An unexpected error occurred. Please try again later.</p>
          <a href="/" class="back-link">← Back to Home</a>
        </div>
      </body>
      </html>
    `);
  }
});

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function generateErrorPage(errors) {
  const errorList = errors.map(err => `
    <li><strong>${err.field}:</strong> ${err.message}</li>
  `).join('');

  const submittedValues = `
    <h3>Submitted Values:</h3>
    <ul>
      ${errors.map(err => `<li><strong>${err.field}:</strong> ${err.value !== undefined && err.value !== null ? err.value : '(not provided)'}</li>`).join('')}
    </ul>
  `;

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Validation Error - Express Form Project</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="container error-container">
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <h1>Form Validation Error</h1>
        <p>Please fix the following errors and try again:</p>
        <ul class="error-list">
          ${errorList}
        </ul>
        ${submittedValues}
        <a href="/" class="back-link">← Back to Form</a>
      </div>
    </body>
    </html>
  `;
}

function generateSuccessPage(name, email, age, message) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Success - Express Form Project</title>
      <link rel="stylesheet" href="/style.css">
    </head>
    <body>
      <div class="container success-container">
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <h1>Thank You!</h1>
        <p>Thank you, <strong>${name}</strong>. Your form was submitted successfully.</p>
        <div class="submission-details">
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Age:</strong> ${age}</p>
          <p><strong>Message:</strong> ${message}</p>
        </div>
        <a href="/" class="back-link">← Back to Home</a>
      </div>
    </body>
    </html>
  `;
}

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});