import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, Card, CardContent } from '@mui/material';

import WebIcon from '@mui/icons-material/Language';
import CodeIcon from '@mui/icons-material/Code';
import PhotoIcon from '@mui/icons-material/PhotoLibrary';
import VideoIcon from '@mui/icons-material/Videocam';

import styles from '../styles/Services.module.css';

function Services() {

  const services = [
    {
      title: "Web Design",
      description: "Creating clean and responsive website designs.",
      icon: <WebIcon className={styles.icon} />,
      color: styles.blue,
    },
    {
      title: "Frontend Development",
      description: "Building interactive websites using HTML, CSS, and JavaScript.",
      icon: <CodeIcon className={styles.icon} />,
      color: styles.green,
    },
    {
      title: "Photo Editing",
      description: "Editing creative and attractive photos using editing tools.",
      icon: <PhotoIcon className={styles.icon} />,
      color: styles.orange,
    },
    {
      title: "Video Editing",
      description: "Creating and editing cinematic and creative videos.",
      icon: <VideoIcon className={styles.icon} />,
      color: styles.blue,
    }
  ];

  return (
    <>
      <Helmet>
        <title>Services | Yashraj Thakur</title>

        <meta
          name="description"
          content="Explore services by Yashraj Thakur including web design, frontend development, photo editing, and video editing."
        />

        <meta
          name="keywords"
          content="Yashraj Thakur, Web Design, Frontend Development, Photo Editing, Video Editing"
        />

        <meta name="author" content="Yashraj Thakur" />
      </Helmet>

      <Box className={styles.container}>

        <Typography variant="h3" className={styles.title}>
          My Services
        </Typography>

        <Box className={styles.cards}>
          {services.map((service, index) => (
            <Card
              key={index}
              className={`${styles.card} ${service.color}`}
            >
              <CardContent>

                <div>
                  {service.icon}
                </div>

                <Typography className={styles.cardTitle}>
                  {service.title}
                </Typography>

                <Typography className={styles.text}>
                  {service.description}
                </Typography>

              </CardContent>
            </Card>
          ))}
        </Box>

      </Box>
    </>
  );
}

export default Services;