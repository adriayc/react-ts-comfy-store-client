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
        + Shadcn/ui (URL: https://ui.shadcn.com/docs/installation/vite)
            $ npm install -D @types/node        // Install @types/node
            $ npx shadcn@latest init            // Run the CLI
                > Ok to proceed? (y) y
                > ? Select a component library Radix
                > ? Which preset would you like to use? Nova
            $ npx shadcn@latest add button      // Add components (add the Button component)
        + Redux Toolkit
            $ npm install @reduxjs/toolkit react-redux
        + React-Router-Dom
            $ npm i react-router-dom
        + Axios HTTP
            $ npm install axios

    - Remove dependencies
        + Regular dependencies
            $ npm uninstall {{PACKAGE_NAME}}
        + Development dependencies 
            $ npm uninstall {{PACKAGE_NAME}} --save-dev
            $ npm uninstall {{PACKAGE_NAME}} -D

* Shadcn/ui
    - Change Theme (URL: https://ui.shadcn.com/create?preset=b1Ymqvgiu)
        $ npx shadcn@latest init --preset b1Yn96132 --template vite
            > ? A components.json file already exists. Would you like to overwrite it? › (y/N) y
            > ? Would you like to re-install existing UI components? › (y/N) y
    - Components
        + Button
            $ npx shadcn@latest add button
        + Dropdown Menu
            $ npx shadcn@latest add dropdown-menu
        + Separator
            $ npx shadcn@latest add separator
        + Card
            $ npx shadcn@latest add card
        + Carousel
            $ npx shadcn@latest add carousel
        + Skeleton
            $ npx shadcn@latest add skeleton
        + Label, Input, Select, Slider and Checkbox
            $ npx shadcn@latest add label field input select slider checkbox
        + Pagination
            $ npx shadcn@latest add pagination
        + Sonner (Notificación)
            $ npx shadcn@latest add sonner
        + React-Icons (Radix-ui)
            $ npm i @radix-ui/react-icons
        + Table
            $ npx shadcn@latest add table
