import styled from "@emotion/styled";
import colors from "../../../styles/colors";
interface headerProps {
  paddingLeft?: string;
  background?: string;
  buttonBackground?: string;
  color?: string;
  textColor?: string;
}
export const MainContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
`;
export const Line = styled.div`
  display: none;
  width: 100%;
  height: 2px;
  background: ${colors.secondary01};
  @media (max-width: 600px) {
    display: block;
  }
`;
export const LeftContainer = styled.div`
  display: flex;
  flex-direction: column;
`;
export const Heading = styled.h1`
  font-size: 28px;
  letter-spacing: 0px;
  line-height: 125%;
  font-weight: bold;
  color: ${(p) => p.color};
`;
export const Text = styled.p<headerProps>`
  font-size: 14px;
  letter-spacing: 0px;
  line-height: 125%;
  font-weight: bold;
  color: ${(p) => p.textColor};
`;
export const ToggleContainer = styled.div<headerProps>`
  display: flex;
  align-items: center;
  width: 50px;
  height: 24px;
  background: ${colors.secondary12};
  background: ${(props) => props.background};
  border-radius: 12px;
  padding-left: ${(props) => props.paddingLeft};
`;
export const Togglebutton = styled.button<headerProps>`
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: ${(props) => props.buttonBackground};
  border: none;
`;
export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  @media (max-width: 600px) {
    justify-content: space-between;
    width: 100%;
  }
`;
