import React from "react"
import { ClosePopupLine } from "../assets/svgs/close-popup-line"

export default function DraggableModal({
    children,
    setShowSearch,
    toggleLockClass,
    setShowAdPopup,
}) {
    return (
        <div className='draggable-modal-container'>
            <ClosePopupLine
                setShowSearch={setShowSearch}
                toggleLockClass={toggleLockClass}
                setShowAdPopup={setShowAdPopup}
            />
            {children}
        </div>
    )
}
