export type Project = {
  slug: string;
  title: string;
  headline: string;
  discipline: string;
  image: string;
  imageAlt: string;
  /* Transparent mockups render inside a lavender panel; composed exports fill their box. */
  transparent: boolean;
};

/* Real projects from the Figma portfolio. Images exported from the Figma file. */
export const projects: Project[] = [
  {
    slug: "payforward",
    title: "PayForward",
    headline: "A fast, secure way to send money home from abroad",
    discipline: "Mobile & web application",
    image: "/projects/payforward.png",
    imageAlt: "PayForward money transfer app on laptop and phone",
    transparent: true,
  },
  {
    slug: "zabu",
    title: "Zabu",
    headline: "Simplifying customer onboarding with open banking",
    discipline: "Web application",
    image: "/projects/zabu.png",
    imageAlt: "Zabu Bank onboarding experience on a laptop",
    transparent: false,
  },
  {
    slug: "betaride",
    title: "BetaRide",
    headline: "Connecting riders to quick, affordable transportation",
    discipline: "Mobile application",
    image: "/projects/betaride.png",
    imageAlt: "BetaRide ride-hailing app screens",
    transparent: false,
  },
];
