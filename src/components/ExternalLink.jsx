import React from "react"

export const ExternalLink = ({ href, children, className }) => {
    const handleLinkClick = (event) => {
        event.preventDefault()
        const confirmed = window.confirm(
            "Вы собираетесь перейти по внешней ссылке. Продолжить?"
        )
        if (confirmed) {
            window.open(href, "_blank", "noopener noreferrer")
        }
    }

    return (
        <a
            className={className}
            href={href}
            onClick={handleLinkClick}
            target='_blank'
            rel='noopener noreferrer'
        >
            {children}
        </a>
    )
}

export default ExternalLink
