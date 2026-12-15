import audio from "./audio/shirlie-randall-in-store-radio-retail.mp3";
import image from "./images/in-store-radio-retail.jpg";

export const inStoreRadioShowreel = {
  id: "in-store-radio-retail-showreel",
  title: "In-store Radio Showreel",
  src: audio,
  img: image,
  showreel: false,
  durationSeconds: 61.337778,
  downloadLabel: "Download in-store radio showreel (MP3)",
};

export const inStoreRadioAudioObject = {
  name: inStoreRadioShowreel.title,
  src: inStoreRadioShowreel.src,
  encodingFormat: "audio/mpeg",
  duration: "PT1M1.338S",
};
