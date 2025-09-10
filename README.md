# Getting Started

This application was built using *Firebase Studio* and *Bright Data*.

## Prerequisites
Before you begin, ensure you have the following:
- A Google account
- A Firestore database with a `products` collection
- A [Bright Data API key](https://docs.brightdata.com/api-reference/authentication#how-do-i-generate-a-new-api-key%3F)
- A Gemini API key

## Configuration
To run the app locally, create a `.env` file in the root of your project and add the following environment variables:
```
GEMINI_API_KEY="<YOUR_GEMINI_API_KEY>"

NEXT_PUBLIC_FIREBASE_API_KEY="<YOUR_FIREBASE_API_KEY>"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="<YOUR_FIREBASE_AUTH_DOMAIN>"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="<FIREBASE_PROJECT_ID>"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="<YOUR_FIREBASE_STORAGE_BUCKET>"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="<YOUR_FIREBASE_MESSAGING_SENDER_ID>"
NEXT_PUBLIC_FIREBASE_APP_ID="<YOUR_FIREBASE_APP_ID>"

BRIGHT_DATA_API_KEY="<YOUR_BRIGHT_DATA_API_KEY>"
```

## First Launch
Install the project's dependencies with:
```bash
npm install
```

Then, start the application locally with:
```bash
npm run dev
```

The app will be accessible at `http://localhost:9002`.
