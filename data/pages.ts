export type PageCategory =
  | "academic"
  | "programme"
  | "campus"
  | "information"
  | "admission"
  | "editorial";

export type PageDefinition = {
  slug: string;
  title: string;
  category: PageCategory;
  image: string;
  sections: string[];
};

const definitions: {
  slug: string;
  title: string;
  category: PageCategory;
  sections: string[];
}[] = [
  {
    slug: "about",
    title: "Overview",
    category: "information",
    sections: ["Overview", "Vision", "Mission", "Our Philosophy"]
  },
  {
    slug: "educators",
    title: "Educators",
    category: "academic",
    sections: ["Overview", "Our Educators", "Teaching Methodology"]
  },
  {
    slug: "academics",
    title: "Academics",
    category: "academic",
    sections: ["Overview", "Curriculum", "Learning Approach", "Assessment"]
  },
  {
    slug: "euronova",
    title: "EuroNova",
    category: "programme",
    sections: ["Overview", "Programme Highlights", "Learning Outcomes"]
  },
  {
    slug: "nep-2020-curriculum",
    title: "NEP 2020 Curriculum",
    category: "academic",
    sections: ["Overview", "Curriculum Framework", "Learning Approach"]
  },
  {
    slug: "sel",
    title: "SEL",
    category: "programme",
    sections: ["Overview", "Programme Structure", "Student Development"]
  },
  {
    slug: "well-being",
    title: "Center of Well Being",
    category: "programme",
    sections: ["Overview", "Student Well Being", "Support System"]
  },
  {
    slug: "aspire",
    title: "Aspire",
    category: "programme",
    sections: ["Overview", "Programme Highlights", "Activities"]
  },
  {
    slug: "extra-curricular",
    title: "Extra Curricular Activities",
    category: "programme",
    sections: ["Overview", "Sports", "Performing Arts", "Creative Activities"]
  },
  {
    slug: "digital-learning",
    title: "Digital Learning",
    category: "academic",
    sections: ["Overview", "Technology", "Digital Classrooms"]
  },
  {
    slug: "safety",
    title: "Safety Certification",
    category: "information",
    sections: ["Overview", "Safety Standards", "Campus Security"]
  },
  {
    slug: "orion",
    title: "Orion",
    category: "programme",
    sections: ["Overview", "Programme Highlights"]
  },
  {
    slug: "board-mastery-program",
    title: "Board Mastery Program",
    category: "academic",
    sections: ["Overview", "Programme Structure", "Assessment"]
  },
  {
    slug: "infrastructure",
    title: "Infrastructure",
    category: "information",
    sections: ["Classrooms", "Laboratories", "Library", "Sports Facilities"]
  },
  {
    slug: "schools",
    title: "Our Schools",
    category: "campus",
    sections: ["Our Network", "Campus Facilities", "Admissions"]
  },
  {
    slug: "alumni",
    title: "Alumni",
    category: "editorial",
    sections: ["Our Alumni", "Alumni Stories", "Alumni Network"]
  },
  {
    slug: "blog",
    title: "Blogs",
    category: "editorial",
    sections: ["Latest Blogs", "Featured Articles"]
  },
  {
    slug: "admission",
    title: "Admissions",
    category: "admission",
    sections: ["Admission Process", "Eligibility", "Admission Enquiry"]
  },
  {
    slug: "campus-visit",
    title: "Schedule a Campus Visit",
    category: "admission",
    sections: ["Book an Appointment"]
  },
  {
    slug: "contact",
    title: "Contact Us",
    category: "information",
    sections: ["Contact Information", "Location", "Get in Touch"]
  }
];

export const pages: PageDefinition[] = definitions.map(
  page => ({
    ...page,
    image: `/media/images/pages/${page.slug}-hero.webp`
  })
);

export const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
