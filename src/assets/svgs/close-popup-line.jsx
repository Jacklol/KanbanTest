import React from "react"
import { px } from "../../constants/Px"

export const ClosePopupLine = ({ style = {}, onPointerDown, onClick }) => {
    return (
        <div
            style={style}
            onPointerDown={onPointerDown}
            className='close-popup-line'
            onClick={onClick}
        >
        <div style={{
            border: `${px(6)} solid rgb(0, 0, 0)` ,
            opacity: '0.398',           
            width:  px(60),
      
        }} />
                                   
        </div>
    )
}
