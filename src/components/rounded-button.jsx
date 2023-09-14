import React from "react"

export const RoundedButton = ({ className, style, ...props }) => {
    return (
        <div
            {...props}
            className={`rounded-button-container ${
                props.bgShadow ? "--shadow" : ""
            } ${className || ""}`}
            style={{
                backgroundColor: props.bgColor || "#fff",
                ...style,
            }}
        >
            {props.children}
        </div>
    )
}

export default RoundedButton
