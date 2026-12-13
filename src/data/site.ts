
export type NavigationItem = {
  label: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  title: string;
  description: string;
  location: string;
  email: string;
  availability: string;
  social: {
    github: string;
    linkedin: string;
  };
  navigation: NavigationItem[];
};

export const siteConfig: SiteConfig = {
  name: "Harsh Dhobi",

  title: "Software Engineer | Full-Stack Developer",

  description:
    "Portfolio of Harsh Dhobi, a Computer Engineering graduate and software developer focused on full-stack web development, data science, and building practical software solutions.",

  location: "Gujarat, India",

  email: "harshdhobi31@gmail.com",

  availability: "Open to opportunities",

  social: {
    github: "https://github.com/harshdhobi3108",
    linkedin: "https://www.linkedin.com/in/harshdhobi/",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "/skills" },
    { label: "Experience", href: "/experience" },
    { label: "Certifications", href: "/#certifications" },
    { label: "Contact", href: "/contact" },
  ],
};
