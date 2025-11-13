const express = require("express");
// const mysql = require("mysql2");
const cors = require("cors");
const { sendOrderConfirmationEmail } = require('./mailer');

const app = express();
app.use(express.json());
app.use(cors());

// const conn = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "",
//   database: "shop_ease"
// });

// conn.getConnection((err, connection) => {
//   if (err) {
//     console.log("DB connection failed", err);
//   } else {
//     console.log("DB Connected Successfully!");
//     connection.release();
//   }
// });

// POST store order
app.post("/create-order", async (req, res) => {
  try {
    
    const {
      firstName,
      lastName,
      email, 
      phone,
      address,
      city,
      state,
      zip,
      country,
      cardNumber,
      cardName,
      expiryDate,
      cvv,
      amount
    } = req.body;
  
    const orderItems = {
      firstName,
      lastName,
      email, 
      phone,
      address,
      city,
      state,
      zip,
      country,
      cardNumber,
      cardName,
      expiryDate,
      cvv,
      amount
    }
  
    // Send order confirmation email
    sendOrderConfirmationEmail('michael441lewis@gmail.com', orderItems);
  
    // const sqlOrder = `INSERT INTO orders 
    // (first_name, last_name, email, phone, address, city, state, zip_code, country, card_last_four, card_name, expiry_date, amount)
    // VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  
    // conn.query(sqlOrder, [
    //   firstName, lastName, email, phone, address, city, state, zip, country, cardNumber, cardName, expiryDate, amount
    // ], (err, result) => {
    //   if (err) {
    //     console.log("Error inserting order:", err);
    //     return res.status(500).json({error: err});
    //   }
  
    //   console.log("order created successfully");
    // });
    // Wait 4 seconds using Promise
    await new Promise(resolve => setTimeout(resolve, 4000));
    return res.status(200).json({message: "Order created successfully"});
  } catch (error) {
    return res.status(500).json({ message: 'Internal Server Error' });
  }
});

app.listen(3000, () => console.log("server running"));
