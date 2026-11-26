import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import '../assets/styles/Main.scss';

function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src="https://my-aws-assets.s3.us-west-2.amazonaws.com/portfolio-img/avatar_circle.jpeg" alt="Avatar" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/HilmiAfifi24" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="mailto:hilmiafifi65@gmail.com"><EmailIcon/></a>
          </div>
          <h1>Mohammad Hilmi Afifi</h1>
          <p>Full Stack Developer | ASP.NET Core · Laravel · React · TypeScript</p>
          <p className="hero-contact">Keputih, Surabaya · +62 823-3612-9185</p>

          <div className="mobile_social_icons">
            <a href="https://github.com/HilmiAfifi24" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="mailto:hilmiafifi65@gmail.com"><EmailIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
