import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, LinearProgress } from '@mui/material';

import HtmlIcon from '@mui/icons-material/Html';
import CssIcon from '@mui/icons-material/Css';
import JavascriptIcon from '@mui/icons-material/Javascript';
import StorageIcon from '@mui/icons-material/Storage';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import MovieIcon from '@mui/icons-material/Movie';
import CoffeeIcon from '@mui/icons-material/Coffee';

import styles from '../styles/Skills.module.css';

const technicalSkills = [
  {
    name: 'HTML',
    level: 90,
    icon: <HtmlIcon className={styles.skillIcon} />
  },
  {
    name: 'CSS',
    level: 70,
    icon: <CssIcon className={styles.skillIcon} />
  },
  {
    name: 'JavaScript',
    level: 60,
    icon: <JavascriptIcon className={styles.skillIcon} />
  },
  {
    name: 'Java',
    level: 75,
    icon: <CoffeeIcon className={styles.skillIcon} />
  },
  {
    name: 'MySQL',
    level: 70,
    icon: <StorageIcon className={styles.skillIcon} />
  },
  {
    name: 'Photo Editing',
    level: 88,
    icon: <CameraAltIcon className={styles.skillIcon} />
  },
  {
    name: 'Video Editing',
    level: 93,
    icon: <MovieIcon className={styles.skillIcon} />
  },
];

function Skills() {

  return (
    <>
      <Helmet>
        <title>Skills | Yashraj Thakur</title>

        <meta
          name="description"
          content="Technical skills of Yashraj Thakur including HTML, CSS, JavaScript, Java, MySQL, Photo Editing and Video Editing."
        />

        <meta
          name="keywords"
          content="Yashraj Thakur skills, HTML, CSS, JavaScript, Java, MySQL, Photo Editing, Video Editing"
        />

        <meta name="author" content="Yashraj Thakur" />
      </Helmet>

      <Box className={styles.container}>

        <Typography variant="h2" className={styles.title}>
          Technical Skills
        </Typography>

        <Box className={styles.skillsList}>

          {technicalSkills.map((skill, i) => (
            <Box
              key={i}
              className={styles.skillItem}
            >

              <Box className={styles.skillNameIcon}>
                {skill.icon}

                <Typography className={styles.skillName}>
                  {skill.name}
                </Typography>
              </Box>

              <Box className={styles.progressContainer}>
                <LinearProgress
                  variant="determinate"
                  value={skill.level}
                  className={styles.progressBar}
                />

                <Typography className={styles.skillLevel}>
                  {skill.level}%
                </Typography>
              </Box>

            </Box>
          ))}

        </Box>

      </Box>
    </>
  );
}

export default Skills;