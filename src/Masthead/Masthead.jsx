import mastheadImg from "../assets/Masthead.png";
import "./Masthead.css";
export default function Masthead() {
    return (
        <div className="masthead">
            <img src={mastheadImg} alt="Lauren's Funko Collection"/>
            <h1>Lauren&apos;s Funko Collection</h1>
        </div>
    )
}