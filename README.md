# SupportAI - Chatbot Configuration Platform

SupportAI is a modern web application built with Next.js that allows users to configure and manage their AI chatbots. It includes core features like business identity setup, persona management, and API key configuration.

## 🚀 Features

- **Authentication**: Secure login/logout flow powered by **Scalekit**.
- **Dashboard**: A centralized hub to manage chatbot settings.
- **Business Setup**: Define business name, industry, and description.
- **Persona Management**: Customize bot name, communication tone, and personality.
- **API Access**: Securely manage and view API keys.
- **Protected Routes**: Dashboard access is restricted to authenticated users only.

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Authentication**: [@scalekit-sdk/node](https://www.scalekit.com/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd chatbot
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory and add your Scalekit credentials:
```env
SCALEKIT_ENVIRONMENT_URL=your_scalekit_url
SCALEKIT_CLIENT_ID=your_client_id
SCALEKIT_CLIENT_SECRET=your_client_secret
NEXT_PUBLIC_API_URI=http://localhost:3000
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

- `app/(website-group)/`: Contains the main website pages and components.
- `app/(website-group)/dashboard/`: Dashboard page with protected access.
- `components/common/`: Reusable UI components like `Header`, `Footer`, and `Dashboard`.
- `config/`: Configuration files for external services like Scalekit.
- `public/`: Static assets and images.

## 🔒 Authentication Flow

The app uses a hybrid approach for authentication:
- **Server-side**: `getUserSession` utility verifies the session using cookies.
- **Client-side**: Local state management for UI elements (e.g., dropdowns) and localStorage cleanup during logout.

---
Built with ❤️ by the SupportAI Team.
