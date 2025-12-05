# Currency Converter

A simple web-based **Currency Converter** built with **HTML**, **CSS**, and **JavaScript**. This application allows you to convert an amount from one currency to another in real-time using the [Exchange Rate API](https://www.exchangerate-api.com/).

---

## Features

- Convert between multiple currencies.
- Real-time exchange rates.
- Flag icons displayed for selected currencies.
- User-friendly interface with responsive design.
- Default conversion from **USD → INR**.

---

## Demo

You can see the project live on GitHub Pages (replace with your URL once deployed):

https://YOUR-USERNAME.github.io/currency-converter/

yaml
Copy code

---

## Screenshots

![Currency Converter Screenshot](screenshot.png)  
*(Add a screenshot of your project here if available)*

---

## Installation / Usage

1. **Clone the repository:**

```bash
git clone https://github.com/YOUR-USERNAME/currency-converter.git
Open the project:

Open index.html in your browser.

Or use Live Server in VS Code for a better experience.

Usage:

Enter the amount you want to convert.

Select the From and To currencies.

Click Get Exchange Rate.

The converted amount will be displayed.

Technologies Used
HTML5

CSS3

JavaScript (ES6)

Font Awesome (for icons)

Exchange Rate API (for real-time conversion)

File Structure
pgsql
Copy code
currency-converter/
│
├─ index.html        # Main HTML file
├─ style.css         # Styles for the project
├─ code.js           # JavaScript for dropdown and flags
├─ app.js            # JavaScript for API fetch and conversion
└─ README.md         # Project documentation
API Used
Exchange Rate API: https://api.exchangerate-api.com/v4/latest/

Documentation: https://www.exchangerate-api.com/docs

How It Works
User selects the currencies to convert.

User enters the amount.

When Get Exchange Rate is clicked:

JavaScript fetches data from the Exchange Rate API.

Calculates the conversion based on the selected currencies.

Displays the result in the message section.

Notes
Make sure you have an active internet connection as the conversion uses an API.

You can customize the default currencies in the code.js file.