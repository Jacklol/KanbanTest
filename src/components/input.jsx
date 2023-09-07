import React from "react"

export const Input = ({ toggleLockClass, className, ...props }) => {
    return (
        <input
            {...props}
            className={`input ${className}`}
            readOnly={props.readOnly ? true : false}
            onClick={toggleLockClass}
        />
    )
}

export default Input
