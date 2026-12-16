import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import styled from "styled-components";

import Layout from "../components/layout/layout";
import SEO from "../components/seo";
import { Banner } from "../components/roadblock/banner";
import { Contact } from "../components/roadblock/contact";
import { ContainerDefault } from "../components/container/container";
import Lead from "../components/lead/lead";
import { SectionTitle, SectionMiniTitle } from "../components/type/heading";
import ContactActions from "../components/contact-actions/contact-actions";
import { useAnalyticsConsent } from "../components/analytics-consent";
import { trackEvent } from "../analytics";
import { loadYouTubePlayerApi } from "../youtube-player-api";

import { accent } from "../theme";

const ActiveVideo = createContext();

export function VideoPlaybackProvider({ children }) {
  const [activeId, setActiveId] = useState(null);
  return (
    <ActiveVideo.Provider value={{ activeId, setActiveId }}>
      {children}
    </ActiveVideo.Provider>
  );
}

const VideoPlayer = ({ id, title }) => {
  const { activeId, setActiveId } = useContext(ActiveVideo);
  const { accepted } = useAnalyticsConsent();
  const isActive = activeId === id;
  const focusTarget = useRef(null);
  const moveFocus = useRef(false);
  const iframe = useRef(null);
  const [videoSrc, setVideoSrc] = useState(null);

  useEffect(() => {
    if (moveFocus.current) {
      focusTarget.current?.focus();
      moveFocus.current = false;
    }
  }, [isActive]);

  useEffect(() => {
    if (!isActive || !videoSrc?.includes("enablejsapi=1")) return;
    let attached = true;
    let started = false;
    let player;
    const frame = iframe.current;
    loadYouTubePlayerApi()
      .then((YT) => {
        if (!attached) return;
        function trackPlayback(state) {
          if (!attached) return;
          if (state === YT.PlayerState.ENDED) started = false;
          if (!started && state === YT.PlayerState.PLAYING) {
            started = true;
            trackEvent("video_play", { video_name: title });
          }
        }
        player = new YT.Player(frame, {
          events: {
            onReady: ({ target }) => trackPlayback(target.getPlayerState()),
            onStateChange: ({ data }) => trackPlayback(data),
          },
        });
      })
      .catch(() => {});
    return () => {
      attached = false;
      if (!frame.isConnected) player?.destroy();
    };
  }, [isActive, title, videoSrc]);

  function toggleVideo() {
    moveFocus.current = true;
    if (!isActive) {
      const params = new URLSearchParams({ autoplay: "1" });
      if (accepted) {
        params.set("enablejsapi", "1");
        params.set("origin", window.location.origin);
      }
      setVideoSrc(`https://www.youtube-nocookie.com/embed/${id}?${params}`);
    }
    setActiveId(isActive ? null : id);
  }

  return (
    <>
      <VideoWrapper>
        {isActive ? (
          <iframe
            ref={iframe}
            src={videoSrc}
            title={`${title} voice-over video featuring Shirlie Randall`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <PlayButton
            type="button"
            onClick={toggleVideo}
            aria-describedby="youtube-privacy"
            aria-label={`Allow YouTube and play ${title}`}
            ref={focusTarget}
          >
            <img
              src={`/video-posters/${id}.jpg`}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span aria-hidden="true">▶</span>
          </PlayButton>
        )}
      </VideoWrapper>
      <VideoLinks>
        <a href={`https://www.youtube.com/watch?v=${id}`}>
          Watch {title} on YouTube
        </a>
        {isActive && (
          <button type="button" onClick={toggleVideo} ref={focusTarget}>
            Unload YouTube player
          </button>
        )}
      </VideoLinks>
    </>
  );
};

export const VideoGroup = ({ id, title }) => (
  <div>
    <SectionMiniTitle text={title} />
    <VideoPlayer id={id} title={title} />
  </div>
);

export const YouTubePrivacyNotice = () => (
  <p id="youtube-privacy">
    Playing a video here loads YouTube, which may use cookies or similar
    technologies and receive information about your visit. Choose a play button
    to allow this for that video. See{" "}
    <a
      className="underline"
      href="https://policies.google.com/privacy?hl=en-GB"
    >
      Google’s privacy policy
    </a>
    .
  </p>
);

const Intro = () => (
  <ShowreelsIntro className="m-auto lg:w-8/12 lg:text-lg">
    <p>
      Explore Shirlie Randall’s British female voice-over work across television
      commercials, corporate films, explainer videos, documentaries, online
      campaigns and digital applications.
    </p>

    <p>
      From warm and conversational to bright, authoritative or characterful,
      each performance is tailored to the audience, brand and message.
    </p>
    <p>
      Looking for a voice for your next production? Email Shirlie to discuss
      your brief or request a custom audition. You can also{" "}
      <a className="underline" href="/audio-samples">
        listen to the voice-over demos
      </a>
      .
    </p>
    <ContactActions compact />
    <YouTubePrivacyNotice />
  </ShowreelsIntro>
);

const Showreels = ({ location }) => {
  return (
    <VideoPlaybackProvider>
      <Layout location={location}>
        <SEO
          title="Voice-over Video Portfolio"
          pathname={location.pathname}
          description="Explore Shirlie Randall’s British voice-over portfolio across TV advertising, corporate films, explainer videos, continuity and online campaigns."
        />
        <Lead title="Shirlie Randall — Voice-over Video Portfolio" />
        <ShowreelsContainer className="pt-8 lg:py-16">
          <ContainerDefault>
            <Intro />
            <div className="pt-24">
              <SectionTitle text="TV advertising" classes="pb-10" />

              <div className="grid gap-8 pb-16 lg:grid-cols-3">
                <VideoGroup id="brjGZcMftqg" title="Crosse and Blackwell" />
                <VideoGroup id="gSGrPSTgAgk" title="Selfie Mic" />
                <VideoGroup id="P0lDmfj9Xis" title="Lotto Go" />
                <VideoGroup id="YDMUKlOQfb8" title="Abellio Greater Anglia" />
                <VideoGroup id="rHenWt5-x1U" title="Sky Vegas" />
                <VideoGroup id="-M4eEFR93SE" title="Equazen" />
              </div>
            </div>

            <div>
              <SectionTitle
                text="Corporate and online videos"
                classes="pt-10 pb-10"
              />
              <div className="grid gap-8 pb-16 lg:grid-cols-3">
                <VideoGroup id="wd9O2YUmf4Q" title="Weight Watchers" />
                <VideoGroup id="bqpGmArQiL8" title="Nextdoor App" />
                <VideoGroup id="A0uVkz-jJN4" title="My Morrisons" />
              </div>
            </div>

            <div className="grid gap-8 pb-16 lg:grid-cols-3">
              <div>
                <SectionTitle text="Continuity" classes="pt-10 pb-10" />
                <VideoGroup id="Ghsi0O64gzM" title="Paddington 2" />
              </div>
              <div>
                <SectionTitle text="Singing Advert" classes="pt-10 pb-10" />
                <VideoGroup id="nLZn1S8NEas" title="Kiddizoom Duo" />
              </div>
              <div>
                <SectionTitle text="Infomercial" classes="pt-10 pb-10" />
                <VideoGroup id="-2lcjZsz7Zs" title="KCC 30mph" />
              </div>
            </div>
          </ContainerDefault>
          <Banner
            text="We love working with Shirlie as she’s an absolute pro - always goes the extra mile to make sure clients are happy and does the business every time."
            name="Chris Thorpe"
            company="On The Sly"
          />
          <Contact />
        </ShowreelsContainer>
      </Layout>
    </VideoPlaybackProvider>
  );
};

export default Showreels;

const ShowreelsContainer = styled.div`
  background: white;
`;

const ShowreelsIntro = styled.div`
  &:after {
    content: "";
    width: 42px;
    height: 4px;
    background: ${accent};
    position: absolute;
    left: 50%;
    margin-left: -21px;
  }

  p {
    padding-bottom: 1em;
  }
`;

const VideoWrapper = styled.div`
  position: relative;
  margin-top: 10px;
  aspect-ratio: 16 / 9;
  background: #161616;

  iframe {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
  }
`;

const PlayButton = styled.button`
  display: grid;
  position: absolute;
  inset: 0;
  place-items: center;
  color: white;

  img {
    position: absolute;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  span {
    position: relative;
    border-radius: 999px;
    background: #24283e;
    padding: 0.5rem 1rem;
  }
`;

const VideoLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 1rem;
  margin-top: 0.5rem;
  font-size: 0.875rem;

  a,
  button {
    text-decoration: underline;
  }
`;
