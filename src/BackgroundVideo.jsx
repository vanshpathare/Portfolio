import styles from "./BackgroundVideo.module.css";

const BackgroundVideo = () => {
  return (
    <video autoPlay loop muted playsInline className={styles.background_video}>
      <source
        src="/Hailuo_Video_A cinematic, shallow depth of _431642856407953408.mp4"
        type="video/mp4"
      />
    </video>
  );
};

export default BackgroundVideo;
