import PropTypes from "prop-types";
import "./ItemCard.css";
import sticker from "../assets/OnDisplay.png";
import remove from "../assets/Delete.png";
import duplicate from "../assets/Duplicate.png";

export default function ItemCard({
    funko,
    from,
    number,
    released,
    onDisplay,
    image,
    id,
    deleteFn,
    duplicateFn
}) { 
    return (
        <div className="funkoCard">
            {onDisplay && <div className="onDisplay"> <img src={sticker} title="Funko is on display" />
            </div>}
            <div className="funkoImg">
                <img src={image} alt={funko} />
            </div>
            <div className="cardTitle"> {funko} </div>
            <div className="funkoInfo"> {from} </div>
            <div className="funkoInfo"> {number} </div>
            <div className="funkoInfo"> {released} </div>
            <div className="actions">
                <a href="#" onClick={(evt) => {
                    evt.preventDefault();
                    deleteFn(id)}}>
                <img src={remove} /></a>
            
                <a href="#" onClick={(evt) =>{
                    evt.preventDefault();
                    duplicateFn(id)}}>
                <img src={duplicate} /></a>
            </div>
        </div>
    )
}
ItemCard.propTypes = {
    funko: PropTypes.string,
    from: PropTypes.string,
    number: PropTypes.string,
    released: PropTypes.string,
    onDisplay: PropTypes.bool,
    image: PropTypes.string,
    id: PropTypes.string,
    duplicateFn: PropTypes.func,
    deleteFn: PropTypes.func,
}