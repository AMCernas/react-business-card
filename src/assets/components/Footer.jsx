
import { FaInstagramSquare } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaGithubSquare } from "react-icons/fa";


export default function Footer(){
    return(
        <footer >
            <FaTwitterSquare className="footerIcon"/>
            <FaFacebookSquare className="footerIcon"/>
            <FaInstagramSquare className="footerIcon" />
            <FaGithubSquare className="footerIcon"/>
        </footer>
    )
}