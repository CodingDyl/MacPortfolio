const navLinks = [
    {
      id: 1,
      name: "Projects",
      type: "finder",
    },
    {
      id: 3,
      name: "Contact",
      type: "contact",
    },
    {
      id: 4,
      name: "Resume",
      type: "resume",
    },
  ];
  
  const navIcons = [
    {
      id: 1,
      img: "/icons/wifi.svg",
    },
    {
      id: 2,
      img: "/icons/search.svg",
    },
    {
      id: 3,
      img: "/icons/user.svg",
    },
    {
      id: 4,
      img: "/icons/mode.svg",
    },
  ];
  
  const dockApps = [
    {
      id: "finder",
      name: "Portfolio", // was "Finder"
      icon: "finder.png",
      canOpen: true,
    },
    {
      id: "safari",
      name: "Articles", // was "Safari"
      icon: "safari.png",
      canOpen: true,
    },
    {
      id: "photos",
      name: "Gallery", // was "Photos"
      icon: "photos.png",
      canOpen: true,
    },
    {
      id: "contact",
      name: "Contact", // or "Get in touch"
      icon: "contact.png",
      canOpen: true,
    },
    {
      id: "terminal",
      name: "Skills", // was "Terminal"
      icon: "terminal.png",
      canOpen: true,
    },
    {
      id: "trash",
      name: "Archive", // was "Trash"
      icon: "trash.png",
      canOpen: false,
    },
  ];
  
  const blogPosts = [
    {
      id: 1,
      date: "Dec 4, 2023",
      title:
        "REACT when you see this! 🚀 Unveiling the Power of React in Frontend Development",
      image: "/images/blog1.png",
      link: "https://devlogs.beehiiv.com/p/react-see",
    },
    {
      id: 2,
      date: "Dec 8, 2023",
      title: "A Journey from Zero to Hero ⌨️📈",
      image: "/images/blog3.png",
      link: "https://devlogs.beehiiv.com/p/journey-zero-hero",
    },
    {
      id: 3,
      date: "Aug 15, 2025",
      title: "👨🏻‍💻 Start Developing Today With No Code",
      image: "/images/blog2.png",
      link: "https://devlogs.beehiiv.com/p/start-developing-today-no-code",
    },
  ];
  
  const techStack = [
    {
      category: "Backend",
      items: ["Java", "Express", "NestJS", "Node.js", "Python"],
    },
    {
      category: "Frontend",
      items: ["React.js", "Next.js", "TypeScript"],
    },
    {
      category: "Mobile",
      items: ["React Native", "Expo", "Flutter"],
    },
    {
      category: "Styling",
      items: ["Tailwind CSS", "Sass", "CSS"],
    },
    {
      category: "Database",
      items: ["MongoDB", "PostgreSQL"],
    },
    {
      category: "Dev Ops",
      items: ["Git", "GitHub", "Docker", "AWS", "Terraform"],
    },
  ];
  
  const socials = [
    {
      id: 1,
      text: "Github",
      icon: "/icons/github.svg",
      bg: "#f4656b",
      link: "https://github.com/CodingDyl",
    },
    {
      id: 2,
      text: "Virtara | Design Agency",
      icon: "/icons/atom.svg",
      bg: "#4bcb63",
      link: "https://virtara.co.za/",
    },
    {
      id: 3,
      text: "Twitter/X",
      icon: "/icons/twitter.svg",
      bg: "#ff866b",
      link: "https://x.com/jsmasterypro",
    },
    {
      id: 4,
      text: "LinkedIn",
      icon: "/icons/linkedin.svg",
      bg: "#05b6f6",
      link: "https://www.linkedin.com/in/dylan-petzer/",
    },
  ];
  
  const photosLinks = [
    {
      id: 1,
      icon: "/icons/gicon1.svg",
      title: "Library",
    },
    {
      id: 2,
      icon: "/icons/gicon2.svg",
      title: "Memories",
    },
    {
      id: 3,
      icon: "/icons/file.svg",
      title: "Places",
    },
    {
      id: 4,
      icon: "/icons/gicon4.svg",
      title: "People",
    },
    {
      id: 5,
      icon: "/icons/gicon5.svg",
      title: "Favorites",
    },
  ];
  
  const gallery = [
    {
      id: 1,
      img: "/images/gal1.JPG",
    },
    {
      id: 2,
      img: "/images/gal2.jpeg",
    },
    {
      id: 3,
      img: "/images/gal3.png",
    },
    {
      id: 4,
      img: "/images/gal4.jpg",
    },
  ];
  
  export {
    navLinks,
    navIcons,
    dockApps,
    blogPosts,
    techStack,
    socials,
    photosLinks,
    gallery,
  };
  
  const WORK_LOCATION = {
    id: 1,
    type: "work",
    name: "Work",
    icon: "/icons/work.svg",
    kind: "folder",
    children: [
      // ▶ Project 1
      {
        id: 5,
        name: "Vaja Website Application",
        icon: "/images/folder.png",
        kind: "folder",
        position: "top-10 left-5", // icon position inside Finder
        windowPosition: "top-[5vh] right-5", // optional: Finder window position
        children: [
          {
            id: 1,
            name: "Vaja Project.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-5 left-10",
            description: [
              "I designed and developed the VAJA website to give the brand a fresh, modern online presence.",
              "They’ve been building saunas and steam rooms since the ‘70s, so my goal was to create something that feels premium and trustworthy while still being simple for customers to browse.",
              "t’s clean, fast and built to show off their work the way it deserves.",
            ],
          },
          {
            id: 2,
            name: "vaja.co.za",
            icon: "/images/safari.png",
            kind: "file",
            fileType: "url",
            href: "https://vaja.co.za",
            position: "top-10 right-20",
          },
          {
            id: 4,
            name: "vaja.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-52 right-80",
            imageUrl: "/images/vaja_img.png",
          },
          {
            id: 5,
            name: "Design.fig",
            icon: "/images/plain.png",
            kind: "file",
            fileType: "fig",
            href: "https://google.com",
            position: "top-60 right-20",
          },
        ],
      },
  
      // ▶ Project 2
      {
        id: 6,
        name: "Aureya Digital",
        icon: "/images/folder.png",
        kind: "folder",
        position: "top-52 right-80",
        windowPosition: "top-[20vh] right-7",
        children: [
          {
            id: 1,
            name: "Aureya Digital Project.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-5 right-10",
            description: [
              "I designed and developed the Aureya Digital website to give the brand a fresh, modern online presence.",
              "They’re a full-service marketing agency that helps businesses with everything from digital marketing to content creation.",
              "My goal was to create a website that feels professional and trustworthy while still being simple for customers to browse.",
              "It’s built with Next.js and Tailwind, so it runs fast, looks professional, and works seamlessly on any device.",
            ],
          },
          {
            id: 2,
            name: "aureya.co.za",
            icon: "/images/safari.png",
            kind: "file",
            fileType: "url",
            href: "https://www.aureya.co.za/",
            position: "top-20 left-20",
          },
          {
            id: 4,
            name: "aureya.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-52 left-80",
            imageUrl: "/images/aureya.png",
          },
          {
            id: 5,
            name: "Design.fig",
            icon: "/images/plain.png",
            kind: "file",
            fileType: "fig",
            href: "https://google.com",
            position: "top-60 left-5",
          },
        ],
      },
  
      // ▶ Project 3
      {
        id: 7,
        name: "Clarity Consulting Engineers",
        icon: "/images/folder.png",
        kind: "folder",
        position: "top-10 left-80",
        windowPosition: "top-[33vh] right-7",
        children: [
          {
            id: 1,
            name: "Clarity Consulting Engineers Project.txt",
            icon: "/images/txt.png",
            kind: "file",
            fileType: "txt",
            position: "top-5 left-10",
            description: [
              "I designed and developed the Clarity Consulting Engineers website to give the brand a fresh, modern online presence.",
              "They’re a full-service engineering consultancy that helps businesses with everything from electrical systems to building automation.",
              "My goal was to create a website that feels professional and trustworthy while still being simple for customers to browse.",
              "It’s built with Next.js and Tailwind, so it runs fast, looks professional, and works seamlessly on any device.",
            ],
          },
          {
            id: 2,
            name: "clarityce.co.za",
            icon: "/images/safari.png",
            kind: "file",
            fileType: "url",
            href: "https://www.clarityce.co.za/",
            position: "top-10 right-20",
          },
          {
            id: 4,
            name: "clarity.png",
            icon: "/images/image.png",
            kind: "file",
            fileType: "img",
            position: "top-52 right-80",
            imageUrl: "/images/clarity.png",
          },
          {
            id: 5,
            name: "Design.fig",
            icon: "/images/plain.png",
            kind: "file",
            fileType: "fig",
            href: "https://google.com",
            position: "top-60 right-20",
          },
        ],
      },
    ],
  };
  
  const ABOUT_LOCATION = {
    id: 2,
    type: "about",
    name: "About me",
    icon: "/icons/info.svg",
    kind: "folder",
    children: [
      {
        id: 1,
        name: "me.png",
        icon: "/images/image.png",
        kind: "file",
        fileType: "img",
        position: "top-10 left-5",
        imageUrl: "/images/dylan.png",
      },
      {
        id: 2,
        name: "casual-me.png",
        icon: "/images/image.png",
        kind: "file",
        fileType: "img",
        position: "top-28 right-72",
        imageUrl: "/images/dylan_casual.jpg",
      },
      {
        id: 3,
        name: "conference-me.png",
        icon: "/images/image.png",
        kind: "file",
        fileType: "img",
        position: "top-52 left-80",
        imageUrl: "/images/dylan_conference.png",
      },
      {
        id: 4,
        name: "about-me.txt",
        icon: "/images/txt.png",
        kind: "file",
        fileType: "txt",
        position: "top-60 left-5",
        subtitle: "Meet the Developer Behind the Code",
        image: "/images/dylan_about.jpg",
        description: [
          "Hey! I’m Dylan 👋, a full stack developer who loves building clean, modern web experiences that are both powerful and easy to use.",
"I work mainly with JavaScript, React, and Next.js, focusing on performance, scalability, and interfaces that feel smooth and intuitive.",
"I care a lot about clean UI, solid UX, and writing code that’s readable, maintainable, and actually enjoyable to work with.",
"When I’m not coding or growing my web venture Virtara, you’ll usually find me playing guitar, reading, or exploring new places.",
        ],
      },
    ],
  };
  
  const RESUME_LOCATION = {
    id: 3,
    type: "resume",
    name: "Resume",
    icon: "/icons/file.svg",
    kind: "folder",
    children: [
      {
        id: 1,
        name: "Resume.pdf",
        icon: "/images/pdf.png",
        kind: "file",
        fileType: "pdf",
        // you can add `href` if you want to open a hosted resume
        // href: "/your/resume/path.pdf",
      },
    ],
  };
  
  const TRASH_LOCATION = {
    id: 4,
    type: "trash",
    name: "Trash",
    icon: "/icons/trash.svg",
    kind: "folder",
    children: [
      {
        id: 1,
        name: "trash1.png",
        icon: "/images/image.png",
        kind: "file",
        fileType: "img",
        position: "top-10 left-10",
        imageUrl: "/images/trash-1.png",
      },
      {
        id: 2,
        name: "trash2.png",
        icon: "/images/image.png",
        kind: "file",
        fileType: "img",
        position: "top-40 left-80",
        imageUrl: "/images/trash-2.png",
      },
    ],
  };
  
  export const locations = {
    work: WORK_LOCATION,
    about: ABOUT_LOCATION,
    resume: RESUME_LOCATION,
    trash: TRASH_LOCATION,
  };
  
  const INITIAL_Z_INDEX = 1000;
  
const WINDOW_CONFIG = {
  finder: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  contact: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  resume: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  safari: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  photos: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  terminal: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  txtfile: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
  imgfile: { isOpen: false, isMinimized: false, isMaximized: false, zIndex: INITIAL_Z_INDEX, data: null },
};
  
  export { INITIAL_Z_INDEX, WINDOW_CONFIG };