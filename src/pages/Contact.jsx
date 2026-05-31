import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, TextField, Button, Link } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import styles from '../styles/Contact.module.css';

function Contact() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailto =
      `mailto:yashrajthakur21yt@gmail.com?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`;

    window.location.href = mailto;
  };

  return (
    <>
      <Helmet>
        <title>Contact | Yashraj Thakur</title>

        <meta
          name="description"
          content="Contact Yashraj Thakur for web development, projects, and collaboration."
        />

        <meta
          name="keywords"
          content="Yashraj Thakur contact, web developer contact, portfolio contact"
        />

        <meta name="author" content="Yashraj Thakur" />
      </Helmet>

      <Box className={styles.contactContainer}>

        <Typography variant="h2" className={styles.title}>
          Contact
        </Typography>

        <Typography className={styles.subtitle}>
          Let’s connect and build something amazing together.
        </Typography>

        {/* Contact Details */}
        <Box className={styles.contactInfo}>

          <Typography>
            <EmailIcon fontSize="small" />{' '}
            <strong>Email:</strong> yashrajthakur21yt@gmail.com
          </Typography>

          <Typography>
            <WhatsAppIcon fontSize="small" />{' '}
            <Link
              href="https://wa.me/919583189146"
              target="_blank"
              underline="none"
              aria-label="Contact via WhatsApp"
            >
              +91 9583189146 (WhatsApp)
            </Link>
          </Typography>

        </Box>

        {/* Contact Form */}
        <Box className={styles.formWrapper}>

          <form onSubmit={handleSubmit}>

            <TextField
              fullWidth
              label="Name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className={styles.input}
            />

            <TextField
              fullWidth
              label="Message"
              name="message"
              multiline
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              className={styles.input}
            />

            <Button
              type="submit"
              className={styles.submitButton}
            >
              Send Message
            </Button>

          </form>

        </Box>

      </Box>
    </>
  );
}

export default Contact;