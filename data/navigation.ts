export type MenuLink = {
  label: string;
  href: string;
  isNew?: boolean;
};

export type NavigationItem = {
  label: string;
  href?: string;
  image?: string;
  columns?: MenuLink[][];
};

export const navigation: NavigationItem[] = [
  {
    "label": "Why Birla Open Minds",
    "image": "/media/birla/campus/open-minds-a-birla-school-lucknow-campus-cbse-schools--89b1d551.webp",
    "columns": [
      [
        {
          "label": "The Birla Story",
          "href": "/about"
        },
        {
          "label": "Curriculum",
          "href": "/curriculum"
        },
        {
          "label": "Classrooms & Labs",
          "href": "/classroom"
        }
      ],
      [
        {
          "label": "Infrastructure",
          "href": "/infrastructure"
        },
        {
          "label": "Sports",
          "href": "/sports"
        }
      ]
    ]
  },
  {
    "label": "Parent Resources",
    "image": "/media/birla/gallery/uniform-17f0dc12.webp",
    "columns": [
      [
        {
          "label": "Fee Structure",
          "href": "/fee-structure"
        },
        {
          "label": "Transport",
          "href": "/transport"
        },
        {
          "label": "Uniform",
          "href": "/uniform"
        }
      ],
      [
        {
          "label": "Calendar",
          "href": "/calendar"
        },
        {
          "label": "Syllabus",
          "href": "/syllabus"
        },
        {
          "label": "Book List",
          "href": "/book-list"
        }
      ]
    ]
  },
  {
    "label": "Blogs",
    "href": "/blog"
  },
  {
    "label": "Contact",
    "href": "/contact"
  }
];
