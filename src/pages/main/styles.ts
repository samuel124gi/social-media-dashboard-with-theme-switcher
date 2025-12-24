import styled from "@emotion/styled";
interface mainProps {
  background?: string;
}

export const MainContainer = styled.main<mainProps>`
  display: flex;
  flex-direction: column;
  background: ${(props) => props.background};
  padding: 50px 0px;
`;
export const InnerContainer = styled.div`
  width: 85%;
  max-width: 85%;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;
