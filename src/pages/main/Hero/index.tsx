import Header from "../Header";
import FaceBook from "../../../assets/icons/icon-facebook.svg";
import Twitter from "../../../assets/icons/icon-twitter.svg";
import Instagram from "../../../assets/icons/icon-instagram.svg";
import Youtube from "../../../assets/icons/icon-youtube.svg";
import IncreaseIcon from "../../../assets/icons/icon-up.svg";
import DecreaseIcon from "../../../assets/icons/icon-down.svg";
import {
  CardContainer,
  Card,
  MainContainer,
  Conatainer,
  MiddleContainer,
  UserName,
  Number,
  Text,
  Decrease,
  Increase,
} from "./styles";
const items = [
  {
    icon: FaceBook,
    number: 1987,
    name: "@nathanf",
    text: "Followers",
    increase: "12 Today",
    changeIcon: IncreaseIcon,
  },
  {
    icon: Twitter,
    number: 1044,
    name: "@nathanf",
    text: "Followers",
    increase: "99 Today",
    changeIcon: IncreaseIcon,
  },
  {
    icon: Instagram,
    number: "11k",
    name: "@realnathanf",
    text: "Followers",
    increase: "1099 Today",
    changeIcon: IncreaseIcon,
  },
  {
    icon: Youtube,
    number: 8239,
    name: "Nathan F.",
    text: "Followers",
    decrease: "144 Today",
    changeIcon: DecreaseIcon,
  },
];
interface lightProps {
  light: boolean;
  onClick?: () => void;
}
const Hero = ({ light, onClick }: lightProps) => {
  const background = light ? "#F1F3FA" : "#252B42";
  const color = light ? "#1D1F29" : "#FFFFFF";
  return (
    <MainContainer>
      <Header light={light} onClick={onClick} />
      <CardContainer>
        {items.map((item) => {
          return (
            <Card key={item.decrease} background={background}>
              <Conatainer>
                <item.icon />
                <UserName>{item.name}</UserName>
              </Conatainer>
              <MiddleContainer>
                <Number color={color}> {item.number}</Number>
                <Text>{item.text}</Text>
              </MiddleContainer>
              <Conatainer>
                <item.changeIcon />
                {item.decrease && <Decrease>{item.decrease}</Decrease>}
                {item.increase && <Increase>{item.increase}</Increase>}
              </Conatainer>
            </Card>
          );
        })}
      </CardContainer>
    </MainContainer>
  );
};

export default Hero;
