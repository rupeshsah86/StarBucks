# Starbucks AI-Powered Web App ☕✨

A high-converting, modern web application replica of Starbucks, supercharged with **Google's Gemini 3.0 Pro AI**. Built with Next.js 15 (App Router), Tailwind CSS v4, and Zustand.

## 🚀 Features

### Core E-Commerce
* **14 Core Pages**: Includes a dynamic Homepage, Menu, Product Details, Store Locator, Cart, Checkout, Rewards Dashboard, Account Hub, and Gift Cards.
* **Global State Management**: `zustand` powers the Shopping Cart for instant, friction-free order modification.
* **Modern UI/UX**: Built with a token-based design system in Tailwind, adhering to strict Starbucks brand guidelines (Green, Dark Roast, Gold).
* **Optimized Performance**: Next.js Image optimization for rapid LCP, and mobile-enlarged touch targets for flawless checkout.

### AI Integration (`@google/genai`)
* 💬 **Siren Chatbot**: A sticky, system-prompted AI assistant ready to help with dietary needs and menu questions.
* 🔍 **Natural Language Search**: Ditch the rigid keyword search. Users can ask Gemini for "something warm and not too sweet."
* 🥐 **Real-time Pairings**: AI analyzes a beverage's flavor profile to suggest the perfect food pairing on the Product Detail page.
* 🎯 **Personalized Hero**: Dynamic homepage generation based on the user's loyalty tier, season, and time of day.

## 🛠️ Tech Stack
- **Framework:** Next.js 15 (React 19)
- **Styling:** Tailwind CSS v4
- **State Management:** Zustand
- **Icons:** Lucide React
- **AI:** Google GenAI SDK (`gemini-2.5-pro` mapped to Gemini 3.0 standards)

## 💻 Getting Started

### 1. Clone the repository
\`\`\`bash
git clone https://github.com/rupeshsah86/StarBucks.git
cd StarBucks
\`\`\`

### 2. Install dependencies
\`\`\`bash
npm install
\`\`\`

### 3. Setup Environment Variables
To power the AI features, you need a Gemini API Key from [Google AI Studio](https://aistudio.google.com/).

Create a `.env.local` file in the root directory:
\`\`\`env
GEMINI_API_KEY=your_google_ai_studio_api_key
\`\`\`
*(Note: If you do not provide an API key, the app will gracefully fall back to pre-programmed mocked responses so the UI won't break).*

### 4. Run the development server
\`\`\`bash
npm run dev
\`\`\`
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🌐 Deployment
This project is fully typed and optimized for immediate deployment on Vercel. 
Simply connect your GitHub repository to Vercel and ensure you add the `GEMINI_API_KEY` to your Vercel Environment Variables.

---
*Disclaimer: This is a portfolio project. It is not affiliated with, endorsed by, or sponsored by Starbucks Corporation.*
