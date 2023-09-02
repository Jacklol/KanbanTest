import React from "react"
import RoundedButton from "./rounded-button"
import mapBtnImg from "../assets/images/map-btn-img.png"

export const MapButton = ({ setMapOpen }) => {
    return (
        <div onClick={() => setMapOpen(true)}>
            <RoundedButton bgColor='rgba(255, 255, 255, 0.16)'>
                <img
                    src={mapBtnImg}
                    alt='action-map-button'
                    className='map-btn-img'
                />
            </RoundedButton>
        </div>
    )
}

export default MapButton
