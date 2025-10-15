import "./MyWork.css";
import theme_pattern from "../../assets/theme_pattern.svg";
import mywork_data from "../../assets/mywork_data";
import arrow_icon from "../../assets/arrow_icon.svg";

function MyWork() {
  return (
    <div id="work" className="mywork">
      <div className="mywork-title">
        <h1>My Latest Works</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="mywork-container">
        {mywork_data.map((work, index) => {
          const imageElement = <img key={index} src={work.w_img} alt="" />;

          return work.link ? (
            <div>
              <a
                key={index}
                href={work.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {imageElement}
              </a>
              <h2
                style={{
                  marginTop: "10px",
                  textAlign: "center",
                  color: "gray",
                  fontWeight: 800,
                }}
              >
                {work.w_name}
              </h2>
            </div>
          ) : (
            imageElement
          );
        })}
      </div>
      {/* <div className="mywork-showmore">
            <p>Show More</p>
            <img src={arrow_icon} alt="" />
        </div> */}
    </div>
  );
}

export default MyWork;
