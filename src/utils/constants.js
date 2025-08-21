import IMG0 from "../assets/img0.png";
import IMG1 from "../assets/img1.png";
import IMG2 from "../assets/img2.png";
import IMG3 from "../assets/img3.png";
import IMG4 from "../assets/img4.png";
import IMG5 from "../assets/img5.png";
import IMG6 from "../assets/img6.png";
import IMG7 from "../assets/img7.png";
import IMG8 from "../assets/img8.png";
import IMG9 from "../assets/img9.png";

const BASE_URL = "https://jsonplaceholder.typicode.com";

export const thumbnails = [
  IMG0,
  IMG1,
  IMG2,
  IMG3,
  IMG4,
  IMG5,
  IMG6,
  IMG7,
  IMG8,
  IMG9,
];

export const apiUrls = {
  posts: `${BASE_URL}/posts`,
};

export const texts = {
  loading: "Loading...",
  blogPosts: "Blog Posts",
  layoutOptions: ["Card", "List", "Masonry"],
  errors: {
    responseStatus: "Server responded with status",
    tryAgain: "Please try after sometime.",
  },
};

export const classNames = {
  card: "card",
  list: "list",
  active: "active",
};

export const tags = {
  h1: "h1",
  h2: "h2",
  h3: "h3",
};
