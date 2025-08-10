interface NavigationMenuConfig {
  items: {
    id: {
      title: string;
      href: string;
    }[];
    en: {
      title: string;
      href: string;
    }[];
  };
}

export const navigationMenuConfig: NavigationMenuConfig = {
  items: {
    id: [
      {
        title: "Beranda",
        href: "#",
      },
      {
        title: "Tentang",
        href: "#",
      },
      {
        title: "Menu",
        href: "#",
      },
      {
        title: "Staff",
        href: "#",
      },
      {
        title: "Kontak",
        href: "#",
      },
      {
        title: "Reservasi",
        href: "#",
      },
    ],
    en: [
      {
        title: "Home",
        href: "#",
      },
      {
        title: "About",
        href: "#",
      },
      {
        title: "Menu",
        href: "#",
      },
      {
        title: "Staff",
        href: "#",
      },
      {
        title: "Contact",
        href: "#",
      },
      {
        title: "Reservation",
        href: "#",
      },
    ],
  },
};
