import {
  Container,
  Heading,
  LeftContainer,
  Line,
  MainContainer,
  Text,
  Togglebutton,
  ToggleContainer,
} from "./styles";

interface lightProps {
  light: boolean;
  onClick?: () => void;
}
const Header = ({ light, onClick }: lightProps) => {
  const alignItem = light ? "28px" : "2px";
  const background = light ? "#AEB3CB" : "#1EB589";
  const buttonBackground = light ? "#F1F3FA" : "#252B42";
  const color = light ? "#1D1F29" : "#ffffff";
  const textColor = light ? "#63687D" : "#AEB3CB";
  const sectextColor = light ? "#848BAB" : "#AEB3CB";
  return (
    <MainContainer>
      <LeftContainer>
        <Heading color={color}>Social Media Dashboard</Heading>
        <Text textColor={textColor}>Total Followers: 23,004</Text>
      </LeftContainer>
      <Line />
      <Container>
        <Text textColor={sectextColor}>Dark Mode</Text>
        <ToggleContainer paddingLeft={alignItem} background={background}>
          <Togglebutton onClick={onClick} buttonBackground={buttonBackground} />
        </ToggleContainer>
      </Container>
    </MainContainer>
  );
};

export default Header;
