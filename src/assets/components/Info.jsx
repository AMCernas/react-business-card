import { FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Info(){
    return(
        <header>
        <img src="src\assets\components\fotoedit.png"></img>

        <h1>Arnoldo Magaña</h1>
        <h2>Frontend Developer/Designer</h2>
        <small>https://amcernas.github.io/Portfolio/</small>

        <div className="btnContainer">
            <button className="btnEmail"><MdEmail className="icon"/> Email</button>
            <button className="btnLinkedin"><FaLinkedin className="icon"/>Linkedin</button>
        </div>
        
        </header>
    )
}