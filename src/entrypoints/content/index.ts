import { defineContentScript } from "#imports";
import { extractShortsId } from "./utils";

type RedirectContext = {
  trigger: string;
  url: string;
};

export default defineContentScript({
  matches: ["https://www.youtube.com/*"],
  runAt: "document_start",
  allFrames: false,

  main(ctx) {
    redirectIfShorts({ trigger: "document_start", url: location.href });

    const handler = (event: NavigateEvent) => {
      if (ctx.isValid) {
        const { url } = event.destination;
        redirectIfShorts({ trigger: "navigate event", url });
      }
    };
    navigation.addEventListener("navigate", handler, { signal: ctx.signal });
  },
});

function redirectIfShorts({ trigger, url }: RedirectContext) {
  const shortsId = extractShortsId(url);
  if (shortsId) {
    console.debug(`Redirect triggered at ${trigger}`);
    location.replace(`/watch?v=${shortsId}`);
  }
}
