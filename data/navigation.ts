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
    label: "Why Birla Open Minds",
    image: "/media/images/navigation/why-birla.webp",
    columns: [
      [
        { label: "Overview", href: "/about" },
        { label: "Educators", href: "/educators" },
        { label: "Academics", href: "/academics" },
        { label: "EuroNova", href: "/euronova" },
        {
          label: "NEP 2020 Curriculum",
          href: "/nep-2020-curriculum"
        },
        { label: "SEL", href: "/sel" }
      ],
      [
        {
          label: "Center of Well Being",
          href: "/well-being"
        },
        { label: "Aspire", href: "/aspire" },
        {
          label: "Extra Curricular Activities",
          href: "/extra-curricular"
        },
        {
          label: "Digital Learning",
          href: "/digital-learning"
        },
        {
          label: "Safety Certification",
          href: "/safety"
        },
        {
          label: "Orion",
          href: "/orion",
          isNew: true
        },
        {
          label: "Board Mastery Program",
          href: "/board-mastery-program",
          isNew: true
        }
      ]
    ]
  },
  {
    label: "Our Schools",
    image: "/media/images/navigation/our-schools.webp",
    columns: [
      [
        { label: "Our Schools", href: "/schools" },
        { label: "Campus 01", href: "/campus-1" },
        { label: "Campus 02", href: "/campus-2" }
      ],
      [
        { label: "Campus 03", href: "/campus-3" },
        { label: "Campus 04", href: "/campus-4" },
        {
          label: "Infrastructure",
          href: "/infrastructure"
        }
      ]
    ]
  },
  {
    label: "Blogs",
    href: "/blog"
  },
  {
    label: "Alumni",
    href: "/alumni"
  },
  {
    label: "Contact",
    image: "/media/images/navigation/contact.webp",
    columns: [
      [
        { label: "Contact Us", href: "/contact" },
        { label: "Careers", href: "/career" }
      ],
      [
        {
          label: "Admission Enquiry",
          href: "/admission"
        },
        {
          label: "Schedule a Visit",
          href: "/campus-visit"
        }
      ]
    ]
  }
];
