import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext.jsx';
import { useNavigate } from 'react-router-dom';

import {
  Box, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, Button, IconButton, Stack, Divider, Alert
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const CartPage = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  if (cartItems.length === 0) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mt: 8 }}>
        <ShoppingCartOutlinedIcon sx={{ fontSize: 56, color: 'grey.400', mb: 2 }} />
        <Typography variant="h5">Your cart is empty</Typography>
        <Button
          variant="contained"
          color="primary"
          sx={{ mt: 3 }}
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
        >
          Go Shopping
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 950, mx: 'auto', mt: 5 }}>
      <Typography variant="h4" gutterBottom>Your Cart</Typography>
      <TableContainer component={Paper} elevation={2}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: 'grey.100' }}>
              <TableCell><b>Product</b></TableCell>
              <TableCell align="right"><b>Price</b></TableCell>
              <TableCell align="right"><b>Quantity</b></TableCell>
              <TableCell align="right"><b>Total</b></TableCell>
              <TableCell align="center"><b>Remove</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cartItems.map(item => (
              <TableRow key={item._id}>
                <TableCell>{item.name}</TableCell>
                <TableCell align="right">₹{item.price}</TableCell>
                <TableCell align="right">{item.quantity}</TableCell>
                <TableCell align="right">₹{item.price * item.quantity}</TableCell>
                <TableCell align="center">
                  <IconButton color="error" onClick={() => removeFromCart(item._id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {/* Summary and Actions */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={3}
        justifyContent="space-between"
        alignItems="center"
        sx={{ mt: 4 }}
        divider={<Divider orientation="vertical" flexItem />}
      >
        <Typography variant="h5" color="primary" fontWeight={700}>
          Total: ₹{totalPrice}
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button
            variant="outlined"
            color="warning"
            startIcon={<CleaningServicesIcon />}
            onClick={clearCart}
          >
            Clear Cart
          </Button>
          <Button
            variant="contained"
            color="success"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
};

export default CartPage;
