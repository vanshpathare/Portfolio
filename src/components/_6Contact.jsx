import styles from "./_6Contact.module.css";
import { IoSend } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";

const _6Contact = () => {
  return (
    <div className={styles.contactSection}>
      <div className={styles.contactLeft}>
        <h1 className={styles.title}>
          Contact <span>Me</span>
        </h1>
        <h3 className={styles.subTitle}>Let's Work Together</h3>
        <p>
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of your vision. Feel free to reach out with
          any questions.
        </p>
        <ul className={styles.contactList}>
          <li>
            <IoSend className={styles.icon} />
            <a href="mailto:contact@gmail.com">vanshpathare@gmail.com</a>
          </li>
          <li>
            <FaPhoneAlt className={styles.icon} />
            <span>7386501789</span>
          </li>
        </ul>
      </div>

      <div className={styles.contactRight}>
        <form name="submit-to-google-sheet">
          <input
            type="text"
            name="Name"
            placeholder="Enter Your Name"
            required
          />
          <input
            type="email"
            name="Email"
            placeholder="Enter Your Email"
            required
          />
          <input type="text" name="Subject" placeholder="Enter Your Subject" />
          <textarea
            name="Message"
            rows="6"
            placeholder="Enter Your Message"
            required
          ></textarea>
          <button type="submit" className={styles.submitBtn}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default _6Contact;
