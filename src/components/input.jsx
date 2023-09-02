import React from "react"

export const Input = ({ className, ...props }) => {
    return (
        <input
            {...props}
            className={`input ${className}`}
            readOnly={props.readOnly ? true : false}
        />
    )
}

export default Input
