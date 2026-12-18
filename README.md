# 🎟️ Eventora – Full-Stack Event Booking Platform

Eventora is a full-stack MERN-based event booking platform that allows users to explore events, register accounts, and submit ticket booking requests through secure email OTP verification. It provides an administrative dashboard for managing events, reviewing booking requests, confirming reservations, and tracking payment statuses.

## 🌐 Live Demo

- **Live Application:** https://eventora-frontend-00bs.onrender.com

Explore the live application to experience event browsing, authentication, OTP verification, booking management, and administrative features.

## ✨ Features

### 1. User Authentication & Security
- User registration and login using JWT authentication.
- Password hashing using bcrypt.
- Email OTP verification during account registration.
- OTP-based verification before submitting event booking requests.
- Role-based access control for Admin and User accounts.
- Secure authorization for protected routes.

### 2. Event Management
- Browse and explore available events.
- View detailed event information, including descriptions, dates, categories, images, and ticket prices.
- Admin can create, update, and delete events.
- Support for both free and paid events.
- Manage event seating capacity and availability.

### 3. Smart Booking Management
- Users can request event bookings after OTP verification.
- All booking requests are initially marked as Pending.
- Users can view their booking history and booking status.
- Users can cancel their bookings.
- Admin can confirm or reject booking requests.
- Admin can update payment status as Paid or Not Paid.
- Seat availability is updated upon booking confirmation.
- Booking validation to prevent overbooking.

### 4. Admin Dashboard
- Dedicated administrative dashboard.
- Manage events and incoming booking requests.
- View pending and confirmed bookings.
- Track total revenue and paid bookings.
- Manage booking and payment statuses.
- Administrative access restricted through role-based authorization.

### 5. Email Notifications
- Automated OTP emails for account verification.
- OTP verification for event booking requests.
- Booking confirmation email notifications.
- Integrated Brevo Transactional Email API for reliable email delivery.

### 6. User Interface
- Responsive and interactive user interface.
- Built using React.js and Tailwind CSS.
- Smooth animations and micro-interactions.
- Separate dashboards for users and administrators.
- User-friendly event browsing and booking experience.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Email Service | Brevo API |
| API Communication | REST APIs, Axios |
| Development Tools | Git, GitHub, VS Code |
| Deployment | Render |

## 📁 Project Structure

```text
EVENTORA/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── ...
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── index.js
│   └── package.json
│
├── README.md
└── .gitignore
```

*Note: Folder names may vary depending on the actual project structure.*

## ⚙️ Installation and Setup

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git
- MongoDB Atlas account or local MongoDB installation
- Brevo account for transactional email services

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd EVENTORA
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory and add the following variables:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
BREVO_API_KEY=your_brevo_api_key
EMAIL_USER=your_verified_sender_email
PORT=5000
```

**Important:**
- Replace the placeholder values with your actual credentials.
- Configure a verified sender email in your Brevo account.
- Never upload your `.env` file to GitHub.
- Keep API keys, database credentials, and JWT secrets private.

### 4. Start the Backend

From the `server` directory, run:

```bash
npm run dev
```

Backend server:

```text
http://localhost:5000
```

### 5. Install Frontend Dependencies

Open another terminal and navigate to the client directory:

```bash
cd client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

The frontend typically runs at:

```text
http://localhost:5173
```

Open the frontend URL in your browser to use Eventora locally.

## 🔄 Application Workflow

1. A new user registers on the platform.
2. The user verifies their account using an email OTP.
3. The user logs in and explores available events.
4. The user selects an event and submits a booking request.
5. Email OTP verification authorizes the booking request.
6. The booking request is stored in MongoDB with Pending status.
7. The administrator reviews the booking request.
8. The administrator confirms or rejects the booking.
9. The administrator updates the payment status manually.
10. Upon confirmation, the user receives a booking confirmation email.

## 🚀 Deployment

Eventora is deployed using Render.

| Component | Deployment |
|---|---|
| Frontend | Render |
| Backend | Render |
| Database | MongoDB Atlas |
| Email Service | Brevo |

**Live Links:**

- Frontend: https://eventora-frontend-00bs.onrender.com
- Backend: https://eventora-backend-o1y8.onrender.com

## 🔮 Future Enhancements

- Online payment gateway integration.
- QR-code-based ticket generation.
- Automated event reminder notifications.
- Downloadable event tickets.
- Advanced booking analytics.
- Event reviews and ratings.

## 👩‍💻 Developer

**Developed as a full-stack web development project using the MERN stack.**

---

⭐ If you find this project useful, consider giving it a star on GitHub!

**Eventora – Simplifying Event Discovery and Booking Management.**
