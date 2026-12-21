# LifePulse — Blood Donation Platform

LifePulse is a blood donation platform that connects donors with people who need blood. Donors can register, search for blood donors, and respond to donation requests. Volunteers help manage donation requests and update their statuses, while admin oversee users, manage platform activities, and monitor donations. The platform also includes donor search, funding, dashboard analytics, and an AI-powered chatbot to make blood donation easier and more accessible.

**Live Website:** https://lifepulse-mdriyan143.vercel.app

**Backend Repository:** https://github.com/mdriyan143/blood-donate-server

## Features

- **User Authentication:** Secure registration, login, and session management.
- **Donor Search:** Find blood donors using blood group, district, and upazila.
- **Donation Requests:** Create, view, update, and manage blood donation requests.
- **Donation Management:** Respond to donation requests and track donation progress.
- **Role-Based Dashboard:** Dedicated dashboards for donors, volunteers, and administrators.
- **User Management:** Manage user accounts, roles, and account status.
- **Profile Management:** View and update personal information.
- **Funding System:** Support the platform through Stripe-powered payments.
- **AI Chatbot:** Get answers to general blood donation questions.
- **PDF Export:** Download donor search results.
- **Dashboard Analytics:** View donation statistics and activity charts.
- **Responsive Interface:** Optimized for desktop, tablet, and mobile devices.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Frontend framework |
| TypeScript | Type safety |
| React | UI development |
| Tailwind CSS | Styling |
| Better Auth | Authentication |
| React Hook Form | Form management |
| Zod | Validation |
| Framer Motion | Animations |
| Recharts | Data visualization |
| jsPDF | PDF generation |
| Lucide React | Icons |
| Sonner | Notifications |

## Getting Started

### Prerequisites

- Node.js
- npm
- Running LifePulse backend server

### Installation

Clone the repository:

```bash
git clone https://github.com/mdriyan143/blood-donate-client.git
cd blood-donate-client
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
API_URL=http://localhost:5000
NEXT_PUBLIC_CONTACT_PHONE=your-contact-number
NEXT_PUBLIC_CONTACT_EMAIL=your-contact-email
```

Configure the API URL to point to your running backend server.

### Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```text
app/          Application pages and layouts
components/   Reusable UI components
data/         District and upazila data
hooks/        Custom React hooks
lib/          API helpers, auth, types and utilities
providers/    Application providers
public/       Static assets
```

## Deployment

The frontend is deployed on Vercel.

- Configure `API_URL` with the production backend address.
- Configure the backend's `CLIENT_URL` with the frontend domain.
- Add the required environment variables to the Vercel project settings.

## Related Repository

[LifePulse Server](https://github.com/mdriyan143/blood-donate-server)

---

LifePulse — Connecting people through the power of blood donation.
