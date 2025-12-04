# 🚀 Next.js AI Todo App

A modern, feature-rich productivity application built with **Next.js 16**, **React 19**, and **Tailwind CSS 4**. This app combines traditional task management with advanced tools like a Focus Timer and an AI-powered Smart Clipboard.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Prisma](https://img.shields.io/badge/Prisma-SQLite-2D3748?style=for-the-badge&logo=prisma)

## ✨ Features

- **📝 Task Management**: Create, track, and organize your daily tasks with ease.
- **⏱️ Focus Timer**: Built-in Pomodoro-style timer with "Focus" and "Recharge" modes to boost productivity.
    - Visual progress ring
    - Customizable intervals (Focus: 30m, Break: 5m)
- **🧠 AI Smart Clipboard**: A powerful clipboard manager that doesn't just store text but analyzes it.
    - **AI Summarization**: Automatically extracts key points from pasted content.
    - **History**: Keep track of your copied items.
    - **One-click Copy**: Easily copy content back to your clipboard.
- **🎨 Modern UI/UX**:
    - **Glassmorphism Design**: Sleek, translucent elements.
    - **Animations**: Smooth transitions and micro-interactions using `tailwindcss-animate`.
    - **Responsive**: Fully optimized for all device sizes.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Database**: [SQLite](https://www.sqlite.org/) (via [Prisma](https://www.prisma.io/))
- **Icons**: [Lucide React](https://lucide.dev/)
- **Utilities**: `clsx`, `tailwind-merge`, `date-fns`

## 🚀 Getting Started

Follow these steps to get the project running locally.

### Prerequisites

- **Node.js** (v20 or higher recommended)
- **npm**, **yarn**, or **pnpm**

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/todo-app.git
    cd todo-app
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up the database:**
    Initialize the SQLite database using Prisma.
    ```bash
    npx prisma migrate dev --name init
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Open the app:**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```
todo-app/
├── app/                # Next.js App Router pages and layouts
├── components/         # Reusable React components
│   ├── ui/             # UI primitives (buttons, cards, etc.)
│   ├── ClipboardBoard.tsx # AI Clipboard component
│   └── FocusTimer.tsx     # Focus Timer component
├── lib/                # Utility functions and shared logic
├── prisma/             # Database schema and migrations
├── public/             # Static assets
└── ...
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
