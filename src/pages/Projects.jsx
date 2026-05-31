import React from 'react';
import { Helmet } from 'react-helmet';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip
} from '@mui/material';

import LanguageIcon from '@mui/icons-material/Language';
import LocationOnIcon from '@mui/icons-material/LocationOn';

import styles from '../styles/Projects.module.css';

const TechStack = ({ tech }) => (
  <Box className={styles.tech}>
    {tech.map((t, i) => (
      <Chip
        key={i}
        label={t}
        size="small"
        style={{ color: 'rgb(66, 201, 255)' }}
      />
    ))}
  </Box>
);

function Projects() {

  const projects = [
    {
      title: "Portfolio Website",
      description:
        "Modern responsive animated portfolio website built using React.js.",
      tech: ['React', 'CSS', 'JavaScript'],
      icon: <LanguageIcon className={styles.icon} />,
      color: styles.blue
    },

    {
      title: "My Native Place - Sambalpur",
      description:
        "Responsive website showcasing Sambalpur culture, famous places, and traditions.",
      tech: ['HTML', 'CSS', 'JavaScript'],
      icon: <LocationOnIcon className={styles.icon} />,
      color: styles.green
    }
  ];

  return (
    <>
      <Helmet>
        <title>Projects | Yashraj Thakur</title>

        <meta
          name="description"
          content="Projects by Yashraj Thakur including portfolio website and Sambalpur website."
        />

        <meta
          name="keywords"
          content="Yashraj Thakur projects, Portfolio Website, Sambalpur Website"
        />

        <meta name="author" content="Yashraj Thakur" />
      </Helmet>

      <Box className={styles.container}>

        <Typography variant="h3" className={styles.title}>
          Recent Projects
        </Typography>

        <Typography className={styles.subtitle}>
          Modern websites and creative web projects
        </Typography>

        <Box className={styles.cards}>

          {projects.map((project, index) => (
            <Card
              key={index}
              className={`${styles.card} ${project.color}`}
            >
              <CardContent>

                {project.icon}

                <Typography className={styles.cardTitle}>
                  {project.title}
                </Typography>

                <Typography className={styles.text}>
                  {project.description}
                </Typography>

                <TechStack tech={project.tech} />

              </CardContent>
            </Card>
          ))}

        </Box>

      </Box>
    </>
  );
}

export default Projects;