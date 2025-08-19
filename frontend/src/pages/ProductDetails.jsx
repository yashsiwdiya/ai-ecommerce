import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { CartContext } from '../context/CartContext.jsx';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  CircularProgress,
  Alert,
  Chip,
  Divider,
} from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to load product details');
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <Box sx={{ textAlign: 'center', mt: 6 }}><CircularProgress /></Box>;
  if (error) return <Alert severity="error" sx={{ mt: 4 }}>{error}</Alert>;

  return product ? (
    <Paper sx={{ p: { xs: 2, md: 4 }, maxWidth: 900, mx: 'auto', mt: 4 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={product.image}
            alt={product.name}
            sx={{
              width: '100%',
              maxHeight: 400,
              objectFit: 'cover',
              borderRadius: 2,
              boxShadow: 3,
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h4" gutterBottom>{product.name}</Typography>
          <Typography variant="h5" color="primary" gutterBottom>₹{product.price}</Typography>
          <Typography variant="body1" paragraph>{product.description}</Typography>

          <Box sx={{ mb: 2 }}>
            <Chip label={`Brand: ${product.brand}`} sx={{ mr: 1, mb: { xs: 1, md: 0 } }} />
            <Chip label={`Category: ${product.category}`} sx={{ mr: 1, mb: { xs: 1, md: 0 } }} />
            <Chip
              label={`Stock: ${product.countInStock}`}
              color={product.countInStock > 0 ? 'success' : 'error'}
            />
          </Box>

          <Divider sx={{ my: 2 }} />

          <Button
            variant="contained"
            size="large"
            startIcon={<AddShoppingCartIcon />}
            disabled={product.countInStock === 0}
            onClick={() => addToCart(product)}
          >
            {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        </Grid>
      </Grid>
    </Paper>
  ) : null;
};

export default ProductDetails;
