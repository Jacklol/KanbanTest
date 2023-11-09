
import styled from "styled-components";

const px = (size) =>
  size < 0
    ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
    : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

export const StyledContainer = styled.div`
  padding: ${px(20)} ${px(12)} ${px(0)} ${px(15)};
  background: white;
  height: 100vh;

`;


export const StyledH1 = styled.h1`
  text-align: start;
  font-size: ${px(32)};
  line-height: ${px(32)};
  font-weight: 300;
`;

export const StyledH2 = styled.h2`
  text-align: start;
  padding-bottom:  ${px(40)} ;
  padding-top:${px(32)} ;
  font-size: ${px(15)};
  line-height: ${px(20)};
  font-weight: 400;
`;

export const StyledH3 = styled.h2`
  font-size: ${px(20)};
  line-height: ${px(26)};
  padding-bottom:  ${px(10)} ;
  width:${px(156)} ;
  text-align: start;
  font-weight: 400;
`;

export const StyledP = styled.p`
  font-weight: 400;
  font-size: ${px(15)};
  line-height: ${px(20)};
`;

export const StyledIconWrap = styled.div`
  padding:   ${px(20)} ${px(15)} ;
  background: #ffffff;
position: relative;
`;

export const StyledIconMarkerWrap = styled.div`
 position: absolute;
  top:0;
  right: 0;

`;

