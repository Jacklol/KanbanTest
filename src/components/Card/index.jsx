import React from "react";
import { useNavigate } from "react-router";
import { Link } from "react-router-dom";
import cardImage from "../../assets/images/cards/1.png";
import { TypesIcon } from "./../../types/TypesIcon/index";
import * as S from "./styled";
import { px } from '../../constants/Px';
export const Card = ({
  className,
  image,
  fullSize,
  title,
  addressTitle,
  address,
  outlined,
  link,
  blocked,
  setShowPopup,
  ...props
}) => {
 const navigate= useNavigate()
  const handleClick = () => {
    blocked === 'BLOCKED'&&navigate('/open-soon');
  };
   console.log('test', `${px(39)}`)
  return (
    <>
      {link ? (
        <Link
          to={link}
          {...props}
          className={`card ${outlined ? "card--outlined" : ""} ${
            className || ""
          } home-events-card`}
        >
          <img
            src={`${image ? image : cardImage}`}
            className={`card__image ${fullSize ? "card__image--full" : ""}`}
            alt="card-pic"
          />
        </Link>
      ) : (
        <div
          {...props}
          className={`card ${outlined ? "card--outlined" : ""} ${
            className || ""
          } home-events-card`}
          onClick={handleClick}
        >
          {title && <p style={{
            padding: `${px(20)} ${(px(8))} ${px(31)} ${px(9)}`,    
           lineHeight: `${px(20)}`
          }} className={`font-bold opacity-100 line-clamp-2`}>{title}</p>}
          <S.StyledIconWrap>
            {blocked !== "ACTIVE" ? (
              <S.StyledIcon
                viewBox="0 0 68 68"
                width={px(68)}
                height={px(68)}
                type={TypesIcon.BIGLOCK}
              />
            ) : (
              <></>
            )}

            <img
              src={`${image ? image : cardImage}`}
              className={`card__image ${fullSize ? "card__image--full" : ""}`}
              alt="card-pic"
            />
          </S.StyledIconWrap>
     
            <div className="card__address-wrapper">
              {<p className="card__address-title line-clamp-2">{addressTitle}</p>}
              {<p className="card__address line-clamp-2">{address}</p>}
            </div>
          
        </div>
      )}
    </>
  );
};

export default Card;
