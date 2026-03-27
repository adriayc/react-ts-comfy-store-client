COMFY STORE (React.js with TS, TailwindCSS, Shadcn/ui, RTK and React Router)

* Start anc configure the app (Front-End)
    - Install the application with Vite (URL: https://vite.dev/guide/)
        $ npm create vite@latest comfy-store -- --template react-ts 
            > Ok to proceed? (y) y
            > Install with npm and start now? Yes
        $ npm install                           // Install dependencies
        $ npm run dev                           // Run app
        $ npm install && npm run dev            // Install dependencies and run app (optional)

    - Install dependencies
        + All libraries (optional)
            $ npm install @reduxjs/toolkit react-redux react-router-dom axios

        + Tailwind CSS (Using Vite)
            $ npm install tailwindcss @tailwindcss/vite

    - Remove dependencies
        + Regular dependencies
            $ npm uninstall {{PACKAGE_NAME}}
        + Development dependencies 
            $ npm uninstall {{PACKAGE_NAME}} --save-dev
            $ npm uninstall {{PACKAGE_NAME}} -D