import { TbBracketsAngle } from "react-icons/tb";
import { FaApple } from "react-icons/fa";
import { PiExcludeSquareDuotone } from "react-icons/pi";
import styles from "./_4Skills.module.css";

const _4Skills = () => {
  return (
    <div className={styles.skills}>
      <div className={styles.container}>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1 style={{ color: "white", textAlign: "center", fontWeight: 900 }}>
            My
          </h1>
          <h1 style={{ color: "cyan", textAlign: "center", fontWeight: 900 }}>
            Services
          </h1>
        </div>
        <div className={styles.list}>
          <div className={styles.skillBox}>
            <TbBracketsAngle className={styles.icon} />
            <h2 className={styles.subtitle}>UI/UX Design</h2>
            <p className={styles.para}>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Explicabo maiores ut dolorem nisi fugit earum error recusandae
              repellat incidunt minus. Perspiciatis enim eaque, recusandae minus
              iusto consectetur ut ex minima!
            </p>
            <a href="" className={styles.learn}>
              Learn More
            </a>
          </div>
          <div className={styles.skillBox}>
            <PiExcludeSquareDuotone className={styles.icon} />
            <h2 className={styles.subtitle}>Web Development</h2>
            <p className={styles.para}>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Explicabo maiores ut dolorem nisi fugit earum error recusandae
              repellat incidunt minus. Perspiciatis enim eaque, recusandae minus
              iusto consectetur ut ex minima!
            </p>
            <a href="" className={styles.learn}>
              Learn More
            </a>
          </div>
          <div className={styles.skillBox}>
            <FaApple className={styles.icon} />
            <h2 className={styles.subtitle}>App Development</h2>
            <p className={styles.para}>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Explicabo maiores ut dolorem nisi fugit earum error recusandae
              repellat incidunt minus. Perspiciatis enim eaque, recusandae minus
              iusto consectetur ut ex minima!
            </p>
            <a href="" className={styles.learn}>
              Learn More
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default _4Skills;
