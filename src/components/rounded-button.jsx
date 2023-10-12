import React from "react"

export const RoundedButton = ({ className, style, bgColor, bgShadow, ...props }) => {
    return (
        <div
            {...props}
            className={`rounded-button-container ${
                bgShadow ? "--shadow" : ""
            } ${className || ""}`}
            style={{
                backgroundColor: bgColor || "#fff",
                ...style,
            }}
        >
            {props.children}
        </div>
    )
}

export default RoundedButton
