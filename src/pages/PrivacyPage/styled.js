import { Button } from "@components";
import styled from "styled-components";
import { Icon } from "../../components/Icon";
import { Link } from "react-router-dom";
const px = (size) =>
  size < 0
    ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
    : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledContainer = styled.div`
  padding: ${px(19)} ${px(15)} ${px(72)} ${px(15)};
  background: white;
  height: 100vh;
`;

export const StyledTextInfoContainer = styled.div`
  
  display: flex;
  gap:10px;
  flex-direction: column;
  justify-content: start;
  word-break: break-all;
  
`;

export const StyledH1 = styled.h1`
  text-align: start;
  font-size: ${px(32)};
  font-weight: 400;
`;

export const StyledH2 = styled.h2`
  text-align: start;
`;

export const StyledP = styled.p`
  
`;

