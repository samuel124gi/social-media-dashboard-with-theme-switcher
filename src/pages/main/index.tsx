import { useState } from "react";
import FirstContainer from "./FirstContainer";
import Hero from "./Hero";
import { InnerContainer, MainContainer } from "./styles";

const Main = () => {
  const [light, setLight] = useState(false);
  function handleLight() {
    setLight(!light);
  }
  return (
    <MainContainer background={light ? "#ffffff" : "#1D1F29"}>
      <InnerContainer>
        <Hero light={light} onClick={handleLight} />
        <FirstContainer light={light} />
      </InnerContainer>
    </MainContainer>
  );
};

export default Main;
