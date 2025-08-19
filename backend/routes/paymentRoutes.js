// Mock payment creation endpoint
router.post('/create-payment', async (req, res) => {
  const { amount, currency = 'INR' } = req.body;
  // Return a fake order just like Razorpay would
  const order = {
    id: 'order_mock_' + Math.floor(Math.random() * 100000),
    amount: amount * 100,        // paise like Razorpay
    currency,
    status: 'created',
    receipt: 'demo_rcptid_' + Math.floor(Math.random() * 10000)
  };
  res.status(200).json(order);
});
