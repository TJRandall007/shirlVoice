let playerApi;

export function loadYouTubePlayerApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!playerApi) {
    playerApi = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      window.onYouTubeIframeAPIReady = () => {
        delete window.onYouTubeIframeAPIReady;
        resolve(window.YT);
      };
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.referrerPolicy = "no-referrer";
      script.onerror = () => {
        delete window.onYouTubeIframeAPIReady;
        script.remove();
        playerApi = undefined;
        reject(new Error("YouTube playback tracking is unavailable"));
      };
      document.head.appendChild(script);
    });
  }
  return playerApi;
}
