import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import { Helmet } from 'react-helmet';
import styles from '../styles/About.module.css';

function About() {
  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>About Yashraj Thakur | Full Stack Web Developer</title>

        <meta
          name="description"
          content="Learn about Yashraj Thakur, a passionate Software Engineering student and Full Stack Web Development learner."
        />

        <meta
          name="keywords"
          content="Yashraj Thakur, Full Stack Developer, Frontend Developer, React Developer, Web Developer, Software Engineering Student"
        />

        <meta name="author" content="Yashraj Thakur" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="About Yashraj Thakur" />
        <meta
          property="og:description"
          content="Passionate Software Engineering student and Full Stack Web Development learner."
        />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="Yashraj Portfolio" />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box id={styles.aboutSection} className={styles.aboutContainer}>

        <Typography id={styles.aboutTitle} variant="h2" className={styles.title}>
          About Yashraj Thakur
        </Typography>

        <Typography id={styles.aboutSubtitle} variant="h5" className={styles.subtitle}>
          
        </Typography>

        {/* Biography */}
        <Typography id={styles.bioPara1} className={styles.bio}>
          I am Yashraj Thakur (born 21 April 2006), A passionate Software Engineering student and
          Full Stack Web Development learner currently pursuing
          B.Sc Information Science & Telecommunication (IST),
          2nd Year 4th Semester at Gangadhar Meher University (GMU), Sambalpur.
        </Typography>

        <Typography id={styles.bioPara2} className={styles.bio}>
          I completed my higher secondary education from Aims College, Sambalpur
          and matriculation from Madnawati Public School, Sambalpur.
        </Typography>

        <Typography id={styles.bioPara3} className={styles.bio}>
          I love building responsive websites, learning modern technologies,
          and creating clean user experiences through coding and creative projects.
        </Typography>

        {/* Cards */}
        <Box id={styles.cardsWrapper} className={styles.cardContainer}>

          {/* Career Goal */}
          <Card id={styles.professionalRoleCard} className={styles.card}>
            <CardContent>
              <Typography id={styles.professionalRoleTitle} variant="h6" className={styles.cardTitle}>
                Career Goal
              </Typography>

              <Typography id={styles.professionalRoleText} className={styles.cardText}>
                My goal is to become a professional full stack developer
                and build modern, scalable, and user-friendly web applications.
              </Typography>
            </CardContent>
          </Card>

          {/* Education */}
          <Card id={styles.academicCard} className={styles.card}>
            <CardContent>
              <Typography id={styles.academicTitle} variant="h6" className={styles.cardTitle}>
                Education
              </Typography>

              <Typography id={styles.academicText} className={styles.cardText}>
                Currently pursuing B.Sc IST at Gangadhar Meher University (GMU),
                Sambalpur while continuously improving my skills in programming,
                web development, and software engineering.
              </Typography>
            </CardContent>
          </Card>

          {/* Skills & Passion */}
          <Card id={styles.familyCard} className={styles.card}>
            <CardContent>
              <Typography id={styles.familyTitle} variant="h6" className={styles.cardTitle}>
                Skills & Passion
              </Typography>

              <Typography id={styles.familyText1} className={styles.cardText}>
                Passionate about HTML, CSS, JavaScript, React.js,
                frontend development, and creating modern UI designs.
              </Typography>

              <Typography id={styles.familyText2} className={styles.cardText}>
                I enjoy working on creative web projects and learning
                new technologies to improve my development skills.
              </Typography>

              <Typography id={styles.familyText3} className={styles.cardText}>
                I believe in continuous learning, creativity,
                and building useful digital experiences through coding.
              </Typography>
            </CardContent>
          </Card>

        </Box>
      </Box>
    </>
  );
}

export default About;