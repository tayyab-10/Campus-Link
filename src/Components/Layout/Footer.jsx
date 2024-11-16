import React from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';
import { Facebook, Twitter, LinkedIn, Instagram } from '@mui/icons-material';
import playStore from "../../Assets/Images/playstore.png";
import appStore from "../../Assets/Images/Appstore.png";
import logo from "../../Assets/Images/logo.png";

const Footer = () => {
  return (
    <Box className="bg-gradient-to-r from-blue-900 via-purple-800 to-indigo-700 text-white py-10">
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Logo and Description */}
          <Grid item xs={12} sm={4}>
            <div className="flex flex-row items-center space-x-4">
              <img src={logo} alt="ShopSmart Logo" className="w-24 h-auto mb-4" />
              <Typography variant="body2" color="inherit" className="text-sm leading-relaxed">
                ShopSmart is your go-to destination for all your shopping needs. Discover a wide range of products at unbeatable prices and enjoy a seamless shopping experience.
              </Typography>
            </div>
          </Grid>

          {/* Resources Links */}
          <Grid item xs={6} sm={2} md={2}>
            <Typography variant="h6" gutterBottom className="text-lg font-semibold">
              Resources
            </Typography>
            <a href="/blog" className="block text-white hover:text-red-400 text-sm mb-1">Blog</a>
            <a href="/faqs" className="block text-white hover:text-red-400 text-sm mb-1">FAQs</a>
            <a href="/support" className="block text-white hover:text-red-400 text-sm mb-1">Support</a>
          </Grid>

          {/* Company Links */}
          <Grid item xs={6} sm={2} md={2}>
            <Typography variant="h6" gutterBottom className="text-lg font-semibold">
              Company
            </Typography>
            <a href="/about" className="block text-white hover:text-red-400 text-sm mb-1">About Us</a>
            <a href="/careers" className="block text-white hover:text-red-400 text-sm mb-1">Careers</a>
            <a href="/contact" className="block text-white hover:text-red-400 text-sm mb-1">Contact</a>
          </Grid>

          {/* Download App Section */}
          <Grid item xs={12} sm={4} md={4}>
            <div className="flex flex-col items-center">
              <Typography variant="h6" className="text-lg font-semibold">
                DOWNLOAD OUR APP
              </Typography>
              <Typography variant="body2" className="text-xs text-center mt-2">
                Download the app for Android and iOS to shop on the go.
              </Typography>
              <div className="flex mt-4 space-x-4">
                <img src={playStore} alt="playstore" className="w-28 h-auto cursor-pointer" />
                <img src={appStore} alt="Appstore" className="w-28 h-auto cursor-pointer" />
              </div>
            </div>
          </Grid>

          {/* Social Media Icons */}
          <Grid item xs={12} sm={4} md={4}>
            <Typography variant="h6" gutterBottom className="text-lg font-semibold">
              Follow Us
            </Typography>
            <div className="flex justify-center space-x-4">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-500">
                <Facebook fontSize="large" />
              </a>
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400">
                <Twitter fontSize="large" />
              </a>
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-700">
                <LinkedIn fontSize="large" />
              </a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-white hover:text-pink-500">
                <Instagram fontSize="large" />
              </a>
            </div>
          </Grid>
        </Grid>

        {/* Copyright Section */}
        <Box textAlign="center" pt={5}>
          <Typography variant="body2" color="inherit" className="text-sm">
            &copy; {new Date().getFullYear()} ShopSmart. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
