import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import '../assets/styles/Footer.scss'

function Footer() {
  return (
    <footer>
      <div>
        <a href="https://github.com/HilmiAfifi24" target="_blank" rel="noreferrer"><GitHubIcon/></a>
        <a href="mailto:hilmiafifi65@gmail.com"><EmailIcon/></a>
      </div>
      <p>A portfolio designed & built by Mohammad Hilmi Afifi</p>
    </footer>
  );
}

export default Footer;
