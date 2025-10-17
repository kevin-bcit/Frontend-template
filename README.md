This is React Template with setup for most common usage

File structure

/project-root/src
├── /context                 
│ 
├── /hooks                
│           
├── /reducer
│           
├── /routing                             
│            
├── /services
│  
├── /types
│          
├── main.ts 
│                   
└── package.json

Features:
 - SOLID principles
 - Single responsibility - Each module/file is responsible for a single task or reason to change.
 - Open/Closed principle - Software entities (classes, modules, functions) should be open for extension - but closed for modification; prefer adding new behavior via extension rather than changing existing code.
 - Dependency Inversion - High-level modules should not depend on low-level modules; both should depend on abstractions. Always decoupling and easier testing.


Explaination:
- React Router - Manages navigation and mapping URL paths to components for a seamless single-page application experience. With homepage redirect to /Login, and /Dashboard for template
- http service - A 3 layers http service for decouple domain, route and client service (for implementation layer). Can easily substitute for other route from backend.
- Global storage - React Context (with React Reducer) - Centralized state management using React's built-in hooks for predictable state changes.
- Login Service - Handles user credentials, communicates with the backend, and manages the client-side login process.
- Login and Auth store in http-cookie - Securely stores the JWT token in an HttpOnly cookie, inaccessible to client-side JavaScript.