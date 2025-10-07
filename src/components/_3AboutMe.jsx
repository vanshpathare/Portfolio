import styles from "./_3AboutMe.module.css";

const _3AboutMe = () => {
  return (
    <div className={styles.about_me}>
      <div className={styles.image}></div>
      <div className={styles.details}>
        <div
          style={{
            display: "flex",
            fontFamily: "Montserrat, sans-serif",
            fontSize: "3rem",
          }}
          className="title"
        >
          <h1 style={{ textAlign: "center", fontWeight: 900 }}>About</h1>
          <h1 style={{ color: "cyan", fontWeight: 900, textAlign: "center" }}>
            Me
          </h1>
        </div>
        <h2 className={styles.role}>VIDYALANKAR INSTITUTE OF TECHNOLOGY</h2>
        <p>
          I’m a Computer Science student with a strong passion for front-end
          development and building clean, user-focused web applications. I enjoy
          turning ideas into visually appealing and functional designs that
          deliver seamless user experiences.
        </p>
        <p>
          My skill set includes modern technologies like React, JavaScript,
          Tailwind CSS, and Bootstrap, and I’m constantly exploring new tools to
          stay updated with the latest trends in web development. I believe that
          great design goes hand in hand with efficient code, and I always
          strive to balance both creativity and performance in my projects.
        </p>
        <p>
          I’m currently working on expanding my portfolio by building practical,
          real-world projects that reflect my growth and problem-solving
          abilities. With a continuous drive to learn and improve, I aim to
          contribute to innovative teams and create meaningful digital
          experiences that make a lasting impact.
        </p>
      </div>
    </div>
  );
};

export default _3AboutMe;
