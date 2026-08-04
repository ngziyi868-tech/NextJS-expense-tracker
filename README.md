# Finance Tracker App

I built a finance tracking application using Next.js, Tailwind CSS, and Firebase. In this application both the frontend and the backend are working together. It allows users to securely manage their personal finances by tracking income and expenses, they can view their balance and the expenses are automatically removed making the balance accurate. My application includes visual charts to analyze spending.

## Setup Instructions

For the setup, clone my repository, and navigate into the project folder doing `cd tutorial`. Second install the dependencies by running `npm install`. The project uses Firebase Authentication and Cloud Firestore. Create a Firebase project, enable Authentication and Firestore. Add the Firebase configuration to `lib/firebase/index.js`. After completing the setup, start the development server using `npm run dev` and open the application in your browser at  `http://localhost:3000`.

## Features

The application includes Firebase authentication, allowing users to register, log in, and securely manage their own financial data. Users can add income, record expenses, delete transactions, view expense history, and analyze spending patterns through charts. The interface is built with Tailwind CSS and a design that works across various screen sizes. 

## Usage Guide

Users can begin signing in using their google account. After logging in, they can add income that includes a description, create categories and budget them. The dashboard provides an overview of financial activity and allows users to manage their spending easily.
