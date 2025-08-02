type SocialLinks = {
  name: string;
  iconSrc: string;
  href: string;
};
export const socialLinks: SocialLinks[] = [
  {
    name: "Twitter",
    iconSrc: "/assets/svg/twitter.svg",
    href: "#",
  },
  {
    name: "Instagram",
    iconSrc: "/assets/svg/insta.svg",
    href: "#",
  },
  {
    name: "Facebook",
    iconSrc: "/assets/svg/facebook.svg",
    href: "#",
  },
  {
    name: "LinkedIn",
    iconSrc: "/assets/svg/linkedin.svg",
    href: "#",
  },
];

type MenuItem = {
  name: string;
  href: string;
};
export const menuItems: MenuItem[] = [
  {
    name: "Menu",
    href: "#",
  },
  {
    name: "Family",
    href: "#",
  },
  {
    name: "Find Us",
    href: "#",
  },
];

type MenuOption = {
  name: string;
  imageUrl: string;
  description: string;
  showButton?: boolean;
};
export const menuOptions: MenuOption[] = [
  {
    name: "Pizza",
    imageUrl: "/assets/img/apizzaimage.jpg",
    description:
      "Tomato sauce, mozzarella, hot dog, caramelised onions, red onions and french's mustard drizzle.",
  },
  {
    name: "Drinks",
    imageUrl: "/assets/img/bpizzaimage.jpg",
    description:
      "Mozzarella, BBQ jackfruit, peppers, red onions, sweetcorn and a BBQ drizzle.",
    showButton: true,
  },
  {
    name: "Calzone",
    imageUrl: "/assets/img/apizzaimage.jpg",
    description:
      "Tomato sauce, mozzarella, hot dog, caramelised onions, red onions and french's mustard drizzle.",
  },
];

export const tabs = ["Pizza", "Calzone", "Dessert", "Drinks"];
