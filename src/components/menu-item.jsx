import React from "react"
import { Icon } from './Icon';
import { useNavigate } from 'react-router';


export const MenuItem = ({ iconType,iconWidth,iconHeight,iconViewBox, title, link }) => {
  const navigate = useNavigate();
  function navigateTo (){
    navigate(link)
  }
    return (
        <>
                <div className='menu__item' onClick={navigateTo}>
                    <div className='menu__item-container'>
                        {iconType &&<Icon
                           type={iconType}
                           width={iconWidth}
                           height={iconHeight}
                           viewBox={iconViewBox}

                           />}
                        {title && (
                            <p dangerouslySetInnerHTML={{ __html: title }} />
                        )}
                    </div>
                </div>
        </>
    )
}

export default MenuItem

