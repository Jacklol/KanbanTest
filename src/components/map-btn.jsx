import React from "react"
import RoundedButton from "./rounded-button"
import mapBtnImg from "../assets/images/map-btn-img.png"

export const MapButton = ({ onClick }) => {
    return (
        <RoundedButton bgColor={onClick?'rgba(255, 255, 255, 0.4)': 'rgba(255, 255, 255, 0.5)'} onClick={onClick} active>

            <img
                src={mapBtnImg}
                alt='action-map-button'
                className='map-btn-img '
            />
        </RoundedButton>
    )
}

export default MapButton
