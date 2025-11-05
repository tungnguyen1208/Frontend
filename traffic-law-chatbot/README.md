# Traffic Law Chatbot

This project is a React application built with Vite and styled using Tailwind CSS. It serves as a user interface for an AI chatbot that provides information about traffic laws.

## Project Structure

```
traffic-law-chatbot
├── index.html          # Main HTML file for the application
├── package.json        # NPM configuration file
├── tsconfig.json       # TypeScript configuration file
├── vite.config.ts      # Vite configuration file
├── postcss.config.cjs  # PostCSS configuration for Tailwind CSS
├── tailwind.config.cjs  # Tailwind CSS configuration
├── .gitignore          # Git ignore file
├── README.md           # Project documentation
└── src
    ├── main.tsx       # Entry point for the React application
    ├── App.tsx        # Main App component
    ├── pages
    │   └── Home.tsx   # Landing page component
    ├── components
    │   ├── ChatWindow.tsx  # Chat interface component
    │   ├── Message.tsx      # Individual message component
    │   └── MessageInput.tsx  # User input component
    ├── hooks
    │   └── useChat.ts       # Custom hook for chat management
    ├── services
    │   └── api.ts           # API service for chatbot interactions
    ├── styles
    │   └── index.css        # Global styles and Tailwind CSS import
    └── types
        └── index.ts         # TypeScript types and interfaces
```

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd traffic-law-chatbot
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser:**

   Navigate to `http://localhost:3000` to view the application.

## Features

- Interactive chatbot interface for querying traffic laws.
- Responsive design using Tailwind CSS.
- TypeScript for type safety and better development experience.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.