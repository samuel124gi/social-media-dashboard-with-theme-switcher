import styled from "@emotion/styled";
import colors from "../../../styles/colors";
interface cardProps {
  background?: string;
  color?: string;
}
export const MainContainer = styled.div`
  display: flex;
  gap: 24px;
  flex-direction: column;
`;
export const Heading = styled.h1`
  font-size: 24px;
  line-height: 125%;
  letter-spacing: 0px;
  font-weight: bold;
  color: ${colors.white};
`;
export const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  width: 100%;
  gap: 24px;
`;
export const Card = styled.div<cardProps>`
  width: 100%;
  height: 125px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: center;
  justify-content: center;
  border: none;
  background: ${(p) => p.background};
  border-radius: 5px;
`;

export const Container = styled.div`
  width: 200px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
export const ChangeContainer = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;
export const Number = styled.h1<cardProps>`
  font-size: 32px;
  line-height: 125%;
  letter-spacing: 0px;
  font-weight: bold;
  color: ${(p) => p.color};
`;

export const Text = styled.p<cardProps>`
  font-size: 14px;
  line-height: 125%;
  letter-spacing: 0px;
  color: ${(p) => p.color};
`;
export const Increase = styled.p`
  font-size: 12px;
  line-height: 125%;
  letter-spacing: 0px;
  color: ${colors.secondary12};
  font-weight: bold;
`;
export const Decrease = styled.p`
  font-size: 12px;
  line-height: 125%;
  letter-spacing: 0px;
  font-weight: bold;
  color: ${colors.secondary11};
`;
