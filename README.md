# HealthPay - Medical Claim Review Dashboard

A React dashboard for side-by-side comparison of claim metadata and PDF documentation.

## Core Features
- **Split-Screen Layout**: Synchronized view of PDF documents and extracted claim data.
- **Interactive Navigation**: Direct jump to specific document segments and bill pages.
- **Claims Analysis**: Visual highlighting of non-medical expenses (NME) and policy violations.
- **Data Detail**: Comprehensive patient, hospitalization, and itemized bill views.

## Tech Stack
- React 19 (Vite)
- TypeScript
- Tailwind CSS 4
- react-pdf
- Lucide React

## Getting Started

### Prerequisites
- Node.js (Latest LTS)
- npm

### Installation
1. Install dependencies:
   ```bash
   npm install --force
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```

## Development
The project follows a modular component structure. UI primitives are located in `src/components/ui/`, while feature-specific logic is contained within the main component directory. Data is loaded from `public/data.json`.
