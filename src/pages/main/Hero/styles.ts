import styled from "@emotion/styled";
import colors from "../../../styles/colors";
interface heroProps {
  background?: string;
  color?: string;
}
export const MainContainer = styled.div`
  display: flex;
  gap: 48px;
  flex-direction: column;
`;
export const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  width: 100%;
  gap: 24px;
`;
export const Card = styled.div<heroProps>`
  width: 100%;
  height: 216px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: center;
  justify-content: center;
  border: 1px solid ${colors.secondary13};
  border-width: 3px 0px 0px 0px;
  background: ${(p) => p.background};
  border-radius: 5px;
`;
export const MiddleContainer = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
`;
export const Conatainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;
export const Number = styled.h1<heroProps>`
  font-size: 56px;
  line-height: 85%;
  letter-spacing: -2%;
  font-weight: bold;
  color: ${(p) => p.color};
`;
export const UserName = styled.p`
  font-size: 12px;
  line-height: 125%;
  letter-spacing: 0px;
  font-weight: bold;
  color: ${colors.secondary02};
`;
export const Text = styled.p`
  font-size: 12px;
  line-height: 125%;
  letter-spacing: 5px;
  font-weight: 400;
  color: ${colors.secondary02};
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
