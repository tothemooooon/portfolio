export interface SocialLink {
  platform: "github" | "twitter" | "linkedin" | "email" | "website";
  url: string;
  label: string;
}

const socialLinks: SocialLink[] = [
  {
    platform: "github",
    url: "https://github.com/",
    label: "GitHub",
  },
  {
    platform: "email",
    url: "mailto:duckduckqkqk@outlook.com",
    label: "Email",
  },
];

export default socialLinks;
