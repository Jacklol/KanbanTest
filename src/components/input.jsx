import React from "react"

export const Input = ({ onChange, className, ...props }) => {
    return (
        <input
            {...props}
            className={`input ${className}`}
            readOnly={props.readOnly ? true : false}
            onChange={onChange}
        />
    )
}

export default Input
