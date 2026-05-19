# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.




# CredFlow – Smart Digital Lending Platform

CredFlow is a modern multi-step digital loan application platform built using React.js and Tailwind CSS. The project simplifies the traditional loan application process by providing a clean, responsive, and user-friendly fintech experience.

---

# Features

- Multi-Step Loan Application Workflow
- Dynamic Step Navigation
- Real-Time Form Validation
- PAN & Aadhaar Verification
- Auto Address Detection using PIN Code
- Conditional Co-Applicant Logic
- Document Upload System
- Digital Signature Support
- Final Review & Submission
- Local Storage Persistence
- Responsive UI Design
- Smooth Animations & Transitions

---

# Tech Stack

## Frontend

- React.js
- Tailwind CSS
- Zustand
- React Hook Form
- Zod
- Framer Motion
- React Dropzone
- React Signature Canvas
- React Hot Toast
- React Icons

---

# Project Structure

```bash
src/
│
├── components/
│   ├── layout/
│   │   ├── ProgressBar.jsx
│   │   └── Stepper.jsx
│   │
│   └── steps/
│       ├── Step1Loan.jsx
│       ├── Step2Personal.jsx
│       ├── Step3KYC.jsx
│       ├── Step4Address.jsx
│       ├── Step5Employment.jsx
│       ├── Step6CoApplicant.jsx
│       ├── Step7Documents.jsx
│       └── Step8Review.jsx
│
├── pages/
│   └── LoanApplication.jsx
│
├── store/
│   └── useLoanStore.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

# Application Workflow

## Step 1 – Loan Details

Users select:

- Loan type
- Loan amount
- Loan tenure

---

## Step 2 – Personal Information

Users enter:

- Full name
- Email
- Mobile number
- Date of birth
- Gender

---

## Step 3 – KYC Verification

The system validates:

- PAN card number
- Aadhaar card number

---

## Step 4 – Address Details

Users provide:

- Address
- PIN code
- Residence type

City and state are automatically detected using PIN code mapping.

---

## Step 5 – Employment Information

Users enter:

- Employment type
- Company name
- Monthly income
- Work experience

---

## Step 6 – Co-Applicant Information

This step is dynamically shown based on:

- Loan type
- Loan amount

The step is automatically skipped if not required.

---

## Step 7 – Document Upload

Users can:

- Upload documents
- Upload PDFs/images
- Add digital signatures

---

## Step 8 – Review & Submit

Users review all information before final submission.

---

# State Management

The project uses Zustand for lightweight global state management.

Managed states include:

- Current step
- Form data
- Navigation actions
- Reset functionality
- Local storage synchronization

---

# UI/UX Highlights

- Clean SaaS Dashboard Style
- Responsive Layout
- Minimal Design
- Smooth Animations
- Modern Form Experience
- Professional Step Navigation

---

# Local Storage Support

The application stores progress in browser local storage to prevent data loss during refresh or accidental closure.

---

# Challenges Faced

- Multi-step state management
- Dynamic step rendering
- Responsive stepper alignment
- File upload previews
- Tailwind CSS configuration
- Form validation handling

---

# Future Enhancements

- Backend Integration
- MongoDB Database
- JWT Authentication
- Real KYC APIs
- AI-Based Eligibility Prediction
- Admin Dashboard
- Loan Tracking System
- Email & SMS Notifications
- Cloud File Storage

---

# Advantages

- Easy to use
- Digital-first process
- Reduced paperwork
- Faster application workflow
- Responsive design
- Scalable architecture

---

# Learning Outcomes

This project helped in understanding:

- React component architecture
- State management
- Form validation
- Responsive UI design
- Tailwind CSS
- Multi-step workflows
- Conditional rendering
- File handling systems

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
```

---

## Install Dependencies

```bash
npm install
```

---

## Run Development Server

```bash
npm run dev
```

---

# Conclusion

CredFlow demonstrates how modern frontend technologies can simplify and digitize the loan application process. The platform provides a professional fintech-style user experience while implementing important concepts such as:

- Multi-step forms
- KYC verification
- Document uploads
- Dynamic workflows
- Persistent state management

The project serves as a strong foundation for building a production-ready digital lending platform.

---

# Author

## Ganesh Mathe

Final Year B.Tech IT Student  
MERN Stack Developer  
Frontend & Full Stack Enthusiast