# Shipping Box — CRA (Frontend Only)

Frontend-only React app (Create React App) matching the FE assessment.

## Features
- View A: Add Box form
  - Receiver (required)
  - Weight in kg (required, negatives not allowed → defaults to 0 with message)
  - Color picker → shows RGB string
  - Destination country (Sweden / China / Brazil / Australia)
  - Save to localStorage (simulated POST)
- View B: List of saved boxes
  - Receiver, Weight, Color (visual box + rgb text), Country, Calculated cost in INR
- Navbar switching between Add and List
- Responsive layout with simple CSS (no Tailwind, no Vite)
- State via React Context
- Two "endpoints" simulated via async functions in Context:
  - `apiGetBoxes()` (GET)
  - `apiSaveBox()` (POST)

## Shipping multipliers
- Sweden: 7.35
- China: 11.53
- Brazil: 15.63
- Australia: 50.09

## Run locally
1. Install deps
   ```bash
   npm install
