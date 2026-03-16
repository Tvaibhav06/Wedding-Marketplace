require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const vendorRoutes = require('./routes/vendors');
const inquiryRoutes = require('./routes/inquiries');
const authMiddleware = require('./middleware/auth');
const pool = require('./db');

const app = express();
app.use(express.json());
app.use('/auth', authRoutes);
app.use('/inquiries', authMiddleware, inquiryRoutes);

async function runTest() {
  console.log("--- Starting self-test ---");
  
  // 1. Login to get token
  const loginRes = await fetch('http://localhost:3001/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'test@user.com', password: 'password123' })
  });
  const loginData = await loginRes.json();
  const token = loginData.data.token;

  // 2. Call inquiries/mine
  console.log("Calling inquiries/mine with token...");
  const inqRes = await fetch('http://localhost:3001/inquiries/mine', {
    headers: { 'Authorization': 'Bearer ' + token }
  });
  const inqData = await inqRes.json();
  console.log("Response:", JSON.stringify(inqData));
  
  process.exit(0);
}

const server = app.listen(3001, () => {
  runTest().catch(e => {
    console.error("Test Failed:", e);
    process.exit(1);
  });
});
