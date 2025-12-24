import FaceBook from "../../../assets/icons/icon-facebook.svg";
import Twitter from "../../../assets/icons/icon-twitter.svg";
import Instagram from "../../../assets/icons/icon-instagram.svg";
import Youtube from "../../../assets/icons/icon-youtube.svg";
import IncreaseIcon from "../../../assets/icons/icon-up.svg";
import DecreaseIcon from "../../../assets/icons/icon-down.svg";

interface cardProps {
  light?: boolean;
}
import {
  Card,
  CardContainer,
  ChangeContainer,
  Container,
  Decrease,
  Heading,
  Increase,
  MainContainer,
  Number,
  Text,
} from "./styles";
const items = [
  {
    icon: FaceBook,
    number: 87,
    text: "Page Views",
    increase: "3%",
    changeIcon: IncreaseIcon,
  },
  {
    icon: FaceBook,
    number: 52,
    text: "Likes",
    decrease: "2%",
    changeIcon: DecreaseIcon,
  },
  {
    icon: Instagram,
    number: 5462,
    text: "Likes",
    increase: "2257%",
    changeIcon: IncreaseIcon,
  },
  {
    icon: Instagram,
    number: "52k",
    text: "Profile Views",
    increase: "1375%",
    changeIcon: IncreaseIcon,
  },
  {
    icon: Twitter,
    number: 117,
    text: "Retweets",
    increase: "303%",
    changeIcon: IncreaseIcon,
  },
  {
    icon: Twitter,
    number: 507,
    text: "Likes",
    increase: "553%",
    changeIcon: IncreaseIcon,
  },
  {
    icon: Youtube,
    number: 107,
    text: "Likes",
    decrease: "19%",
    changeIcon: DecreaseIcon,
  },
  {
    icon: Youtube,
    number: 1407,
    text: "Total Views",
    decrease: "12%",
    changeIcon: DecreaseIcon,
  },
];
const FirstContainer = ({ light }: cardProps) => {
  const background = light ? "#F1F3FA" : "#252B42";
  const color = light ? "#1D1F29" : "#FFFFFF";
  const secColor = light ? "#63687D" : "#AEB3CB";
  return (
    <MainContainer>
      <Heading>Overview - Today</Heading>
      <CardContainer>
        {items.map((item) => {
          return (
            <Card key={item.number} background={background}>
              <Container>
                <Text color={secColor}>{item.text}</Text>
                <item.icon />
              </Container>
              <Container>
                <Number color={color}>{item.number}</Number>
                <ChangeContainer>
                  <item.changeIcon />
                  {item.decrease && <Decrease>{item.decrease}</Decrease>}
                  {item.increase && <Increase>{item.increase}</Increase>}
                </ChangeContainer>
              </Container>
            </Card>
          );
        })}
      </CardContainer>
    </MainContainer>
  );
};

export default FirstContainer;
