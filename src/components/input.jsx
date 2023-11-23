import React from "react"

export const Input = ({ onChange, className,style, ...props }) => {
    return (
        <input
            {...props}
            className={`input ${className}`}
            readOnly={props.readOnly ? true : false}
            onChange={onChange}
            style={{
                ...style
            }}
        />
    )
}

export default Input
