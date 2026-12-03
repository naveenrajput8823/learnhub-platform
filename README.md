
# LearnHub Platform

A modern Learning Management System (LMS) designed to provide a structured and interactive digital learning experience.

## Overview

LearnHub is a full-stack learning platform currently under development. It provides a centralized environment for learners to explore courses, manage their learning activities, access educational content, and interact with the learning community.

The frontend is built with Next.js and TypeScript. Backend integration with Spring Boot and PostgreSQL is planned.

## Features

- Modern and responsive landing page
- User authentication interface
- Course library with search and filtering
- Course details pages
- Personalized learning dashboard
- My Learning section
- Community discussions interface
- User profile and settings
- Help center and FAQ
- Articles and educational content
- Interactive dashboard components

## Technology Stack

### Frontend
- Next.js
- React.js
- TypeScript
- Tailwind CSS
- Lucide React
- Recharts
- React Hook Form
- Zod

### Backend (Planned Integration)
- Java
- Spring Boot
- Spring Security
- REST APIs

### Database (Planned Integration)
- PostgreSQL

### Development Tools
- Visual Studio Code
- Git
- GitHub
- npm

## Project Structure

```text
frontend/
├── src/
│   ├── app/
│   │   ├── articles/
│   │   ├── community/
│   │   ├── course-library/
│   │   ├── courses/
│   │   ├── dashboard/
│   │   ├── help/
│   │   ├── login/
│   │   ├── my-learning/
│   │   ├── profile/
│   │   ├── register/
│   │   └── settings/
│   ├── components/
│   │   ├── blogs/
│   │   ├── courses/
│   │   ├── dashboard/
│   │   └── layout/
│   ├── lib/
│   ├── services/
│   ├── types/
│   └── proxy.ts
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (LTS version recommended)
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/naveenrajput8823/learnhub-platform.git
```

2. Navigate to the frontend directory:

```bash
cd learnhub-platform/frontend
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser:

```text
http://localhost:3000
```

## Current Development Status

- [x] Frontend project setup
- [x] Landing page
- [x] Dashboard UI
- [x] Course library UI
- [x] Course details pages
- [x] Authentication pages UI
- [x] Profile and settings UI
- [x] Community UI
- [ ] Spring Boot backend integration
- [ ] PostgreSQL database integration
- [ ] Production authentication and authorization
- [ ] Complete end-to-end testing
- [ ] Deployment

## Future Enhancements

- Role-based access control
- Course enrollment and progress tracking
- Secure authentication with JWT
- Admin dashboard
- Online assessments and quizzes
- AI-powered learning assistant
- Course management APIs
- Cloud deployment

## Author

**Naveen Rajput**

- GitHub: https://github.com/naveenrajput8823
- LinkedIn: https://www.linkedin.com/in/naveen-tanwar-422325251/
- Portfolio: https://naveentanwar.vercel.app/

---

*LearnHub Platform — Building a better digital learning experience.*
