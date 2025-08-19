// backend/routes/orderRoutes.js
import express from 'express';
import Order from '../models/OrderModel.js';

const router = express.Router();

// @desc   Create a new order
// @route  POST /api/orders
// @access Public (can be changed to Private if using auth)
router.post('/', async (req, res) => {
  const { cartItems, shippingInfo, totalPrice } = req.body;

  // Validation: cart must not be empty
  if (!cartItems || cartItems.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  try {
    // Transform cartItems from frontend format to match schema
    const formattedItems = cartItems.map(item => ({
      name: item.name,
      qty: item.quantity,    // your model likely has "qty"
      image: item.image,
      price: item.price,
      product: item._id      // must be a valid ObjectId from product collection
    }));

    const order = new Order({
      orderItems: formattedItems,
      shippingInfo,
      totalPrice,
      isPaid: false,
      paidAt: null,
    });

    const createdOrder = await order.save();

    res.status(201).json(createdOrder);
  } catch (error) {
    console.error('Order creation failed:', error);
    res.status(500).json({
      message: 'Server error',
      error: error.message
    });
  }
});

// @desc   Create mock payment order (simulated Razorpay)
// @route  POST /api/orders/create-payment
router.post('/create-payment', async (req, res) => {
  const { amount, currency = 'INR' } = req.body;

  // Create a fake payment order object mimicking Razorpay response
  const order = {
    id: 'order_mock_' + Math.floor(Math.random() * 100000),
    amount: amount * 100,  // amount in paise
    currency,
    status: 'created',
    receipt: 'demo_rcptid_' + Math.floor(Math.random() * 10000),
  };

  res.status(200).json(order);
});

// @desc   Verify payment (mock simulation)
// @route  POST /api/orders/verify-payment
// @access Public (can later be protected)
router.post('/verify-payment', async (req, res) => {
  const { orderId } = req.body;
  try {
    await Order.findByIdAndUpdate(orderId, { isPaid: true, paidAt: Date.now() });
    res.status(200).json({ success: true, message: 'Payment verified and order marked as paid', simulation: true });
  } catch (error) {
    console.error('Payment verification failed:', error);
    res.status(500).json({ success: false, message: 'Payment verification failed', error: error.message });
  }
});

export default router;
