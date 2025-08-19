import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext.jsx';
import { useNavigate } from 'react-router-dom';
import api from '../api'; // axios instance

import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Divider,
  Alert,
  CircularProgress,
} from '@mui/material';

const CheckoutPage = () => {
  const { cartItems, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [shippingInfo, setShippingInfo] = useState({
    name: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };

  const totalPrice = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    // Validate shipping info fields
    for (const key in shippingInfo) {
      if (!shippingInfo[key]) {
        setError(`Please enter your ${key}.`);
        return;
      }
    }

    setLoading(true);
    setError('');

    try {
      const orderPayload = {
        cartItems,
        shippingInfo,
        totalPrice,
      };

      // 1. Create order
      const { data: createdOrder } = await api.post('/orders', orderPayload);
      console.log('Order created:', createdOrder);

      // 2. Create payment order (simulate Razorpay)
      const { data: paymentOrder } = await api.post('/orders/create-payment', {
        amount: totalPrice,
        currency: 'INR',
      });
      console.log('Mock payment order:', paymentOrder);

      // 3. Simulate payment delay
      setTimeout(async () => {
        alert('✅ Payment simulated as successful!');

        // 4. Verify payment & mark order paid
        await api.post('/orders/verify-payment', {
          orderId: createdOrder._id,
          razorpay_payment_id: 'mock_pay_' + Math.floor(Math.random() * 1000000),
          razorpay_order_id: paymentOrder.id,
          razorpay_signature: 'mock_signature',
        });

        clearCart();
        navigate('/');
      }, 1000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to place order.');
    }

    setLoading(false);
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', mt: 5, mb: 10 }}>
      <Typography variant="h4" gutterBottom>
        Checkout
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Order Summary
        </Typography>
        <List dense>
          {cartItems.map(item => (
            <ListItem key={item._id} sx={{ justifyContent: 'space-between' }}>
              <ListItemText primary={`${item.name} × ${item.quantity}`} />
              <Typography>₹{item.price * item.quantity}</Typography>
            </ListItem>
          ))}
          <Divider />
          <ListItem sx={{ justifyContent: 'space-between', fontWeight: 'bold' }}>
            <ListItemText primary="Total" />
            <Typography variant="subtitle1">₹{totalPrice}</Typography>
          </ListItem>
        </List>

        <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
          Shipping Information
        </Typography>
        <form onSubmit={handleSubmit} noValidate>
          <TextField
            label="Name"
            name="name"
            value={shippingInfo.name}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Address"
            name="address"
            value={shippingInfo.address}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="City"
            name="city"
            value={shippingInfo.city}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Postal Code"
            name="postalCode"
            value={shippingInfo.postalCode}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Country"
            name="country"
            value={shippingInfo.country}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />

          <Button
            type="submit"
            variant="contained"
            color="success"
            fullWidth
            size="large"
            sx={{ mt: 3 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} /> : 'Place Order & Pay'}
          </Button>
        </form>
      </Paper>
    </Box>
  );
};

export default CheckoutPage;
