import React from "react"

export const RoundedButton = (props) => {
    return (
        <div
            className={`rounded-button-container ${
                props.bgShadow ? "--shadow" : ""
            }`}
            style={{
                backgroundColor: props.bgColor || "#fff",
            }}
        >
            {props.children}
        </div>
    )
}

export default RoundedButton
