import styles from "./_5Projects.module.css";

const _5Projects = () => {
  return (
    <div className={styles.projects}>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            color: "white",
            textAlign: "center",
            fontWeight: 900,
            marginBottom: "40px",
          }}
        >
          My
        </h1>
        <h1
          style={{
            color: "cyan",
            textAlign: "center",
            fontWeight: 900,
            marginBottom: "40px",
          }}
        >
          Projects
        </h1>
      </div>
      <div id="heroCarousel" class="carousel slide" data-bs-ride="carousel">
        <div class="carousel-inner">
          <div class="carousel-item active">
            <img
              src="./Project_Image_1.png"
              class="d-block w-100"
              alt="Slide 1"
              style={{ height: "500px", objectFit: "contain" }}
            />
            <div class="carousel-caption d-none d-md-block">
              <h5
                style={{
                  color: "white",
                  textShadow: "0 0 10px black, 0 0 20px black, 0 0 40px black",
                }}
              >
                Beautiful UI Designs
              </h5>
              <p
                style={{
                  color: "white",
                  textShadow: "0 0 10px black, 0 0 20px black, 0 0 40px black",
                }}
              >
                Creating modern, responsive interfaces with elegance.
              </p>
              <button class="btn btn-info">Learn More</button>
            </div>
          </div>

          <div class="carousel-item">
            <img
              src="./Project_Image_2.png"
              class="d-block w-100"
              alt="Slide 2"
              style={{ height: "500px", objectFit: "contain" }}
            />
            <div class="carousel-caption d-none d-md-block">
              <h5
                style={{
                  color: "white",
                  textShadow: "0 0 10px #0ef, 0 0 20px #0ef, 0 0 30px #0ef",
                }}
              >
                Front-End Development
              </h5>
              <p
                style={{
                  color: "white",
                  textShadow: "0 0 10px #0ef, 0 0 20px #0ef, 0 0 30px #0ef",
                }}
              >
                Building seamless user experiences using React and Bootstrap.
              </p>
              <button class="btn btn-info">Learn More</button>
            </div>
          </div>

          <div class="carousel-item">
            <img
              src="./Project_Image_3.png"
              class="d-block w-100"
              alt="Slide 3"
              style={{ height: "500px", objectFit: "contain" }}
            />
            <div class="carousel-caption d-none d-md-block">
              <h5
                style={{
                  color: "white",
                  textShadow: "0 0 10px black, 0 0 20px black, 0 0 40px black",
                }}
              >
                Responsive Web Design
              </h5>
              <p
                style={{
                  color: "white",
                  textShadow: "0 0 10px black, 0 0 20px black, 0 0 40px black",
                }}
              >
                Ensuring websites look great on all devices.
              </p>
              <button class="btn btn-info">Learn More</button>
            </div>
          </div>
        </div>

        <button
          class="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span class="carousel-control-prev-icon"></span>
        </button>
        <button
          class="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span class="carousel-control-next-icon"></span>
        </button>
      </div>
    </div>
  );
};

export default _5Projects;
