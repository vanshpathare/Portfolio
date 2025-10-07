import styles from "./_2Home.module.css";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const _2Home = () => {
  return (
    <div className={styles.about_me}>
      <div className={styles.text}>
        <h3> Hello!</h3>
        <h1> I am Vanshvardhan Pathare...</h1>
        <h2 className={styles.role}>Front-End Developer</h2>
        <p>
          I’m a passionate Computer Science student specializing in front-end
          development. I love crafting responsive, user-friendly web interfaces
          using React, JavaScript, and modern tools. Always eager to learn, I
          turn ideas into efficient, engaging digital experiences.
        </p>
        <div className={styles.symbols}>
          <a href="">
            <FaInstagram />
          </a>
          <a href="">
            <FaLinkedin />
          </a>
          <a href="">
            <FaGithub />
          </a>
          <a href="">
            <MdEmail />
          </a>
        </div>
        <button className={styles.more_button}>More About Me</button>
      </div>
      <div className={styles.image}></div>
    </div>
  );
};

export default _2Home;
