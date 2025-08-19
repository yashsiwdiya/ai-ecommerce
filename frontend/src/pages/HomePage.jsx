import React, { useEffect, useState, useContext } from 'react';
import api from '../api';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext.jsx';

import { Grid, Card, CardContent, CardMedia, Typography, Button, CardActions, Box } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await api.get('/products');
      setProducts(data);
    };
    fetchProducts();
  }, []);

  return (
    <Box sx={{ maxWidth: 1440, width: '100%', mx: 'auto', px: 3, mt: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        🛍 Products
      </Typography>
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product._id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 3, borderRadius: 2 }}>
              <Link to={`/products/${product._id}`} style={{ textDecoration: 'none' }}>
                <Box
                  sx={{
                    height: 220,
                    position: 'relative',
                    overflow: 'hidden',
                    borderTopLeftRadius: 8,
                    borderTopRightRadius: 8,
                    backgroundColor: '#f9f9f9',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <CardMedia
                    component="img"
                    image={product.image}
                    alt={product.name}
                    sx={{
                      maxHeight: '100%',
                      maxWidth: '100%',
                      objectFit: 'contain',
                    }}
                  />
                </Box>
              </Link>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" component="div" gutterBottom>
                  {product.name}
                </Typography>
                <Typography variant="body1" color="primary" fontWeight={600}>
                  ₹{product.price}
                </Typography>
              </CardContent>
              <CardActions sx={{ pb: 2, px: 2 }}>
                <Button
                  component={Link}
                  to={`/products/${product._id}`}
                  variant="outlined"
                  color="info"
                  size="small"
                  startIcon={<InfoOutlinedIcon />}
                >
                  View Details
                </Button>
                <Button
                  variant="contained"
                  color="success"
                  size="small"
                  startIcon={<ShoppingCartIcon />}
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default HomePage;
