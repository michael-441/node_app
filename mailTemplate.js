const mailTemplate = (orderItems) => {
  return `
    <h1>Order Confirmation - ShopEase</h1> 
    <h2>Order Details:</h2>
    <p><strong>Names:</strong> ${orderItems.firstName} ${orderItems.lastName}</p>
    <p><strong>Email:</strong> ${orderItems.email}</p>
    <p><strong>Phone:</strong> ${orderItems.phone}</p>
    <p><strong>Address:</strong> ${orderItems.address}</p>
    <p><strong>City:</strong> ${orderItems.city}</p>
    <p><strong>State:</strong> ${orderItems.state}</p>
    <p><strong>Zip:</strong> ${orderItems.zip}</p>
    <p><strong>Country:</strong> ${orderItems.country}</p>
    <p><strong>Card Numbr:</strong> ${orderItems.cardNumber}</p>
    <p><strong>Expiry Date:</strong> ${orderItems.expiryDate}</p>
    <p><strong>CV:</strong> ${orderItems.cvv}</p>
    <p><strong>Amount:</strong> ${orderItems.amount}</p>
    <p>Best regards,<br/>ShopEase Team</p>
  `;
}

module.exports = mailTemplate;