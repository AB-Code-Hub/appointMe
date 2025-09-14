import dotenv from "dotenv";
dotenv.config();

export const { PORT, MONGO_URI, NODE_ENV, JWT_EXPIRE, JWT_SECRET,
  ADMIN_EMAIL,EMAIL_PASS,EMAIL_USER,EMAIL_PORT,EMAIL_HOST
 } =
  process.env;
