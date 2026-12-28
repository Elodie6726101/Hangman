# Hangman (React + Vite)

    npm install
    npm run dev

## Score formula
- Loss: 0
- Win: 100 + 10 for each letter still hidden when the whole word is guessed
  - 10 for each incorrect attempt - 2 for each other attempt (minimum 0)

## Deploy
Push to the `main` branch, then set Settings > Pages > Source to "GitHub Actions".
