import { Button } from "@components";
import styled from "styled-components";
import { Icon } from "../../components/Icon";
import { Link } from "react-router-dom";
const px = (size) =>
  size < 0
    ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
    : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledContainer = styled.div`
  padding: ${px(10)} ${px(15)} ${(props) => props.bottom || `${px(30)}`}
    ${px(15)};
    
`;

export const StyledOptionContainer = styled.div`
  border: solid black 2px;
`;

export const StyledText = styled.p`
  color: #0a84fe;
  font-size: ${px(15)};
  font-weight: 400;
`;

export const StyledObjectItem = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: ${(props) =>
    props.padding || `${px(19)} ${px(15)} ${px(25)} ${px(15)}`};
  border-radius: ${px(0)};
  border-bottom: ${(props) => props.border || "solid #000 1px"};
`;

export const StyledUserInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: ${px(29)};
`;

export const StyledAddOfficeInfo = styled.p`
  font-size: ${px(15)};
  line-height: ${px(20)};
`;

export const StyledAddOffice = styled.h1`
  font-size: ${px(20)};
  line-height: ${px(43)};
`;

export const StyledAddOfficeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  padding-left: ${px(15)};
  padding-right: ${px(45)};
`;

export const StyledUserName = styled.h1`
  font-size: ${px(32)};
  line-height: ${px(43)};
`;

export const StyledUserID = styled.h1`
  font-size: ${px(20)};
  line-height: ${px(26)};
`;

export const StyledImg = styled.img`
  background: #e8f2ff;
  padding: ${px(10)} ${px(15)};
  margin-bottom: ${px(20)};
`;

export const StyledTitle = styled.div`
  font-size: ${px(20)};
  font-weight: 400;
  line-height: ${px(26)};
    margin-left: ${(props) =>
      props.padding || 0};
    width: 100%;
`;

export const StyledIcon = styled(Icon)`
  
    
    width: 15%;
`;
