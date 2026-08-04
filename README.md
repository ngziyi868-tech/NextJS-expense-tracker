# Finance Tracker App

I built a finance tracking application using Next.js, Tailwind CSS, and Firebase. This application combines both frontend and backend technologies to create a user friendly experience. It allows users to manage their personal finances by tracking income and expenses, viewing their current balance and automatically updating the balance total when transactions are added or removed. The application also includes visual charts to help users analyze their spending.

## Setup Instructions

To setup the project, clone my repository, and navigate into the project folder doing `cd tutorial`. Install the required dependencies by running `npm install`. The project uses Firebase Authentication and Cloud Firestore. Create a Firebase project, enable Authentication and Firestore. Add the Firebase configuration to `lib/firebase/index.js`. After completing the setup, start the development server using `npm run dev` and open the application in your browser at  `http://localhost:3000`.

## Features

The application includes Firebase authentication, allowing users to register, log in, and securely manage their own financial data. Users can add income, record expenses, delete transactions, view expense history, and analyze their expense categories through charts. The interface is built with Tailwind CSS and is designed to work across various screen sizes. 

## Usage Guide

Users can begin by signing in with their google account. After logging in, they can add income entries, create expense categories and manage their spending. The dashboard provides an overview of financial activity, allowing users to track their balance and organize their finances easily.
