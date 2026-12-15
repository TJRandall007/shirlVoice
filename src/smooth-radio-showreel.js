import audio from "./audio/smooth-radio-sponsorship-promotions.mp3";
import image from "./images/radio-sponsorship-promotions.jpg";

export const smoothRadioShowreel = {
  title: "Smooth Radio Sponsorship & Promotions Showreel",
  src: audio,
  img: image,
  showreel: false,
  durationSeconds: 73,
  downloadLabel:
    "Download Smooth Radio sponsorship & promotions showreel (MP3)",
};

export const smoothRadioAudioObject = {
  name: smoothRadioShowreel.title,
  src: smoothRadioShowreel.src,
  encodingFormat: "audio/mpeg",
  duration: "PT1M12.891S",
};
