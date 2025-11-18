# Project Overview

This is a React-based Hospital Management System (HMS) application built with Vite and TypeScript. It provides a comprehensive solution for managing various aspects of a hospital, including patient records, appointments, billing, and staff management. The application features a role-based access control system, with different dashboards and functionalities for Admin, Management, Doctor, Patient, Receptionist, and Pharmacist roles.

The application currently uses mock data and manages its state centrally within the main `App` component. This makes it a standalone frontend application without a backend database.

## Building and Running

### Prerequisites

- Node.js

### Running the application

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Set the `GEMINI_API_KEY`:**
    Create a `.env.local` file in the root of the project and add the following line:
    ```
    GEMINI_API_KEY=your_gemini_api_key
    ```
    Replace `your_gemini_api_key` with your actual Gemini API key.

3.  **Run the application:**
    ```bash
    npm run dev
    ```
    This will start the development server and open the application in your default browser.

### Building the application

To create a production build of the application, run the following command:
```bash
npm run build
```
This will create a `dist` folder with the optimized and minified files.

## Development Conventions

- **Component-Based Architecture:** The application follows a component-based architecture, with reusable components located in the `src/components` directory.
- **Styling:** The project uses Tailwind CSS for styling.
- **Type Safety:** TypeScript is used for type safety, and all the types are defined in the `src/types.ts` file.
- **State Management:** The application's state is managed centrally in the `App.tsx` component.
- **Mock Data:** The application uses mock data from the `src/mockData.ts` file for its initial state.
