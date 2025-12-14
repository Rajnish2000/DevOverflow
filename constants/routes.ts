const ROUTES = {
  HOME: "/",
  SIGN_IN: "/sign-in",
  SIGN_UP: "/sign-up",
};

const sidebarLinks = [
  {
    imageUrl: "/icons/home.svg",
    route: "/",
    label: "Home",
  },
  {
    imageUrl: "/icons/users.svg",
    route: "/community",
    label: "Community",
  },
  {
    imageUrl: "/icons/star.svg",
    route: "/collections",
    label: "Collections",
  },
  {
    imageUrl: "/icons/tag.svg",
    route: "/tags",
    label: "Tags",
  },
  {
    imageUrl: "/icons/user.svg",
    route: "/profile",
    label: "Profile",
  },
  {
    imageUrl: "/icons/question.svg",
    route: "/questions",
    label: "Ask a questions",
  },
];

export default ROUTES;
export { sidebarLinks };
