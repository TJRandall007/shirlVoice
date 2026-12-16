import { captureLandingCampaign } from "./src/analytics";

export { wrapRootElement } from "./src/components/analytics-consent";

export function onClientEntry() {
  captureLandingCampaign();
}
