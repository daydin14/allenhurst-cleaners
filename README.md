# Optio Blue

![Markdown](https://img.shields.io/badge/markdown-%23000000.svg?style=for-the-badge&logo=markdown&logoColor=white)
![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![MUI](https://img.shields.io/badge/MUI-%230081CB.svg?style=for-the-badge&logo=mui&logoColor=white)

![Google Analytics](https://img.shields.io/badge/Google%20Analytics-E37400?style=for-the-badge&logo=google%20analytics&logoColor=white)
![Google Cloud](https://img.shields.io/badge/GoogleCloud-%234285F4.svg?style=for-the-badge&logo=google-cloud&logoColor=white)
![Google Maps Badge](https://img.shields.io/badge/Google%20Maps-4285F4?logo=googlemaps&logoColor=fff&style=for-the-badge)
![Google Street View Badge](https://img.shields.io/badge/Google%20Street%20View-FEC111?logo=googlestreetview&logoColor=000&style=for-the-badge)

[![Netlify Status](https://api.netlify.com/api/v1/badges/3dfcf8e7-8c0b-456c-aca6-1ecfb599de2b/deploy-status)](https://app.netlify.com/sites/allenhurstcleaners/deploys)

| Platform     |                                             URL | Environment |
| :----------- | ----------------------------------------------: | :---------: |
| GitHub Pages | https://daydin14.github.io/allenhurst-cleaners/ | Development |
| Netlify      |         https://allenhurstcleaners.netlify.app/ | Production  |

## Table of Contents

- [Getting Started](#getting-started)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Google Integrations](#goolge-integrations)
- [Screenshots](#screenshots)
- [Environment Variables](#environment-variables)
- [Deployment on GitHub Pages](#deployment-on-github-pages)

## Getting Started

To get started with the project, follow these steps:

1. **Fork the repository**: Click the "Fork" button at the top right of this repository to create a copy of the repository in your GitHub account.
2. **Clone the repository**: Clone the forked repository to your local machine using the following command:
   ```bash
   git clone https://github.com/<your-username>/allenhurst-cleaners.git
   ```
3. **Navigate to the project directory**: Change into the project directory:
   ```bash
   cd optio-blue
   ```
4. **Open with VS Code**: Using the terminal, after you've changed directory into the project:
   ```bash
   code .
   //Daves Side Note: '.' is similar to saying, code "current directory"
   ```
5. **Install dependencies**: Install the required dependencies using npm:
   ```bash
   npm install || npm i
   ```
6. **Start the development server**: Start the development server to run the application locally:
   ```bash
   npm run dev
   ```

## Features

- **Single-Page Application**: Built using React, providing a smooth and responsive user experience.
- **Google Maps Integration**: Utilizes the Google Maps API to display business information and location.
- **Google Analytics Integration**: Tracks and analyzes user interactions to provide insights into user behavior and application performance.
- **Material UI**: Styled using Material UI components for a modern and consistent design.

## Technologies Used

### IDEs/Editors

- **VS Code**: A powerful, lightweight code editor with built-in support for JavaScript, TypeScript, and Node.js.

### Languages

- **JavaScript (JS)**: The main programming language used for building the application.
- **HTML**: Used for structuring the web pages.
- **CSS**: Used for styling the web pages.
- **Markdown (MD)**: Used for writing documentation.

### Version Control

- **Git**: A distributed version control system for tracking changes in source code.
- **GitHub**: A web-based platform for version control and collaboration.

### Frameworks, Platforms, and Libraries

- **NPM**: A package manager for JavaScript, used to install dependencies.
- **React**: A JavaScript library for building user interfaces.
- **React Router**: A library for routing in React applications.
- **Google Maps API**: Used to display maps and business information.
- **Google Analytics Integration**: Tracks and analyzes user interactions for beahvior insights and application performance.
- **Material UI (MUI)**: A popular React UI framework for building responsive and visually appealing user interfaces.

## Google Cloud Console Integrations

### Google Maps API Platform Integration

The application integrates with the Google Maps API Platform to provide detailed information about the business location. This includes displaying the business address, phone number, hours of operation, and more. The Google Maps API is wrapped in Material UI components to ensure a seamless and visually appealing user experience.

For more information on the Google Maps API, visit the [Google Maps API documentation](https://developers.google.com/maps/documentation).

- Google Maps APIs _(Google Libraries)_ used within the application
  - _Maps Embed_
  - _Maps JavaScript_
  - _Places_

Using `@react-google-maps/api` npm package `[Version 2.19.3]`

For more information on the Google Maps API NPM Package/Library, visit [NPM Documentation](https://www.npmjs.com/package/@react-google-maps/api)

### Google Analytics Integration

The application integrates with Google Analytics to track and analyze user interactions. This helps in understanding user behavior, measuring the effectiveness of marketing campaigns, and making data-driven decisions to improve the application. The integration is implemented using the `react-ga4` library, which provides a simple interface for sending data to Google Analytics.

For more information on Google Analytics, visit [Google Analytics documentation](https://developers.google.com/analytics)

Using `@react-ga4` npm package `[Version 2.1.0]`

For more information on the Google Analytics NPM Package/Library, visit [NPM Documentation](https://www.npmjs.com/package/react-ga4)

## Screenshots

<div align="center">
   <img src="./Assets/Images/v2.0/HomePage.png" alt="Home Page" width="400"/>
   <tb />
   <img src="./Assets/Images/v2.0/ContactUs.png" alt="Home Page Contact Us" width="400"/>
</div>

## Environment Variables

Note there is configuration setup that needs to be done on Google Maps Platform Console to use the Google Maps API

See `optio-blue/.env.example`. Copy it to `optio-blue/.env` and fill in real values (never commit a filled-in `.env`).

```
   // Google
   VITE_GOOGLE_TAG_ID
   VITE_GOOGLE_MAPS_API_KEY

   // EmailJS  --Disabled at the moment but Contact Form does work.
   VITE_EMAILJS_SERVICE_ID
   VITE_EMAILJS_TEMPLATE_ID
   VITE_EMAILJS_PUBLIC_KEY
```

## Deployment on GitHub Pages

This project uses the gh-pages node package to deploy the application to GitHub Pages.
Follow these steps to deploy your application:

1. **Install gh-pages**: Install the gh-pages package as a development dependency:
   ```bash
   npm install gh-pages --save-dev
   ```
2. **Update package.json**: Add the following scripts to your package.json file:
   ```json
   "scripts": {
       "predeploy": "npm run build -- --base=/allenhurst-cleaners/",
       "deploy": "gh-pages -d dist",
       "dev": "vite",
       "build": "vite build",
       "preview": "vite preview"
   }
   ```
3. **Base path**: Vite takes the base path from the build command instead of a `homepage` field. The `predeploy` script already builds with `--base=/allenhurst-cleaners/`, which matches the GitHub Pages dev URL above. Netlify production builds with the default base `/`.
4. **Deploy the application**: Run the deploy script to build and deploy the application to GitHub Pages:
   ```bash
   npm run deploy
   ```
