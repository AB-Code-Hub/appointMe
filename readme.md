# 📅 MERN Appointment Booking System  

A **full-stack, responsive appointment booking application** built with the **MERN stack** (MongoDB, Express, React, Node.js).  
This system allows **clients to book time slots** and provides an **admin panel** for managing appointments and schedules.  

🔗 **Live Demo:** [appointme-indol.vercel.app](https://appointme-indol.vercel.app/)  

---

## 🚀 Tech Stack  

**Frontend:**  
- React (Vite)  
- React Router  
- Zustand (state management)  
- React Hook Form + Zod (form validation)  
- Tailwind CSS (styling)  
- Framer Motion (animations)  
- Axios (API requests)  
- date-fns (date utilities)  
- react-day-picker (calendar UI)  
- react-hot-toast (notifications)  

**Backend:**  
- Node.js  
- Express.js  
- MongoDB + Mongoose  
- JSON Web Token (JWT)  
- bcryptjs (password hashing)  
- cookie-parser  
- Nodemailer (emails)  
- node-cron (scheduled jobs)  
- CORS  
- Dotenv  

**Database:**  
- MongoDB Atlas  

**Deployment:**  
- Vercel (Frontend)  
- Render (Backend)  

---

## ✨ Key Features  

### 👥 Client-Facing  
✅ Interactive calendar with **real-time availability**  
✅ Animated booking modal with **validation (React Hook Form + Zod)**  
✅ **Email confirmations** with secure cancellation links  
✅ **Daily reminders** for upcoming appointments  

### 🔑 Admin-Facing  
🔒 **JWT-secured login** with httpOnly cookies  
📊 **Centralized dashboard** with daily appointments  
🗑️ Manage & cancel bookings, block slots manually  
📅 **Dynamic availability management** with working hours & breaks  
📧 **Instant notifications** for new bookings  


---
## ⚡ Getting Started  

### 🔧 Prerequisites  
- Node.js (v18+)  
- npm  
- MongoDB Atlas (or local MongoDB)  
- Git  

<details>
<summary>🖥️ Local Setup (Click to expand)</summary>

```bash
# Clone repo
git clone https://github.com/your-username/mern-booking-app.git
cd mern-booking-app


cd server
npm install
cp .env.example .env   # configure env vars
node seeder.js         # seed default admin & schedule
npm run dev

cd client
npm install
cp .env.example .env.local
npm run dev

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_string
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
ADMIN_EMAIL=admin@example.com
FRONTEND_URL=http://localhost:5173


VITE_API_BASE_URL=http://localhost:5000/api

| Method | Endpoint                          | Description                   | Access |
| ------ | --------------------------------- | ----------------------------- | ------ |
| POST   | `/api/auth/login`                 | Login admin                   | Public |
| POST   | `/api/auth/logout`                | Logout admin                  | Admin  |
| GET    | `/api/auth/check`                 | Check authentication          | Admin  |
| GET    | `/api/appointments?date=...`      | Fetch appointments for a date | Public |
| POST   | `/api/appointments`               | Create appointment            | Public |
| DELETE | `/api/appointments/:id`           | Delete appointment by ID      | Admin  |
| POST   | `/api/appointments/block`         | Block a time slot             | Admin  |
| GET    | `/api/appointments/verify/:token` | Verify appointment via token  | Public |
| DELETE | `/api/appointments/cancel/:token` | Cancel appointment via token  | Public |
| GET    | `/api/availability`               | Get weekly availability       | Public |
| PUT    | `/api/availability`               | Update weekly schedule        | Admin  |



---



