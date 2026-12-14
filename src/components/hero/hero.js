import React, { useEffect, useState } from "react";
import styled from "styled-components";

import { ContainerDefault } from "../container/container";
import { Action, ActionHeroMobile } from "../action/action";
import { MainTitle } from "../type/heading";
import { background, type } from "../../theme";

// Images
import SmileImage from "../../images/smile.jpeg";

export default function Hero(props) {
  const [resi, setResi] = useState(3);

  function handleResize() {
    const w = document.documentElement.clientWidth;

    const size = w > 768 ? 2 : w > 640 ? 1 : 0;

    setResi(size);
  }

  useEffect(() => {
    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <HeroContainer className="hero">
      <ContainerDefault>
        <div className="hero-inner relative pt-28 pb-32 md:py-48 lg:py-52 xl:py-64">
          <Headers>
            <MainTitle text={props.lead} />
            <Sub className="lg:text-2xl lg:w-auto lg:max-w-xl md:text-xl md:w-auto md:max-w-sm pb-12 w-40">
              {props.sub}
            </Sub>
            {props.supporting && <Supporting>{props.supporting}</Supporting>}
          </Headers>

          {resi > 0 ? (
            <Action to="/audio-samples" value="Listen to my voice reels" />
          ) : (
            <ActionHeroMobile
              to="/audio-samples"
              value="Listen to my voice reels"
            />
          )}

          {resi > 1 ? (
            <ImageContainer>
              <img
                className="w-2/3"
                src={SmileImage}
                alt="Shirlie Randall"
                width="920"
                height="900"
                decoding="async"
                fetchPriority="high"
              />
            </ImageContainer>
          ) : resi > 0 ? (
            <ImageContainerTablet>
              <img
                src={SmileImage}
                alt="Shirlie Randall"
                width="920"
                height="900"
                decoding="async"
                fetchPriority="high"
              />
            </ImageContainerTablet>
          ) : (
            <ImageContainerMobile>
              <img
                src={SmileImage}
                alt="Shirlie Randall"
                width="920"
                height="900"
                decoding="async"
                fetchPriority="high"
              />
            </ImageContainerMobile>
          )}
        </div>
      </ContainerDefault>
    </HeroContainer>
  );
}

const HeroContainer = styled.div`
  background: ${background.light};
  position: relative;
  overflow: hidden;
  z-index: 0;

  @media (max-width: 640px) {
    .hero-inner {
      padding-bottom: 24rem;
    }
  }
`;

const Headers = styled.div`
  position: relative;
  z-index: 2;

  @media (min-width: 641px) {
    width: 44%;
  }
`;

const Sub = styled.h2`
  color: ${type.default};
  font-weight: 400;
`;

const Supporting = styled.p`
  color: ${type.default};
  font-size: 1.05rem;
  max-width: 34rem;
  padding: 0 0 2rem;
  position: relative;
  z-index: 2;
`;

const ImageContainer = styled.div`
  position: absolute;
  bottom: 0;
  right: 10%;
  z-index: 1;

  img {
    height: auto;
    margin: 0;
    padding: 0;
    float: right;
  }

  @media (min-width: 641px) {
    width: 55%;
    right: 0;

    img {
      width: 100%;
    }
  }

  @media (min-width: 1024px) {
    width: 48%;
  }
`;

const ImageContainerTablet = styled.div`
  position: absolute;
  bottom: 0;
  right: -20%;
  z-index: 1;

  img {
    width: 520px;
    height: auto;
    margin: 0;
    padding: 0;
    float: right;
  }

  @media (min-width: 641px) {
    width: 55%;
    right: 0;

    img {
      width: 100%;
    }
  }
`;

const ImageContainerMobile = styled.div`
  position: absolute;
  bottom: 0;
  right: -49%;
  z-index: 1;

  img {
    width: 370px;
    height: auto;
    margin: 0;
    padding: 0;
    float: right;
  }
`;
