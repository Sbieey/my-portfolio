/* Change this file to get your personal Porfolio */

// Website related settings
const settings = {
  isSplash: false, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Sbieey's Portfolio",
  description:
    "A passionate individual who always thrives to work on end to end products which develop sustainable and scalable social and technical systems to create impact.",
  og: {
    title: "Muhammad Kabir Suleiman Portfolio",
    type: "website",
    url: "http://sbieey.netlify.com/",
  },
};

//Home Page
const greeting = {
  title: "Muhammad Kabir Suleiman",
  logo_name: "MuhammadKabiruSuleiman",
  nickname: "Sbieey",
  subTitle:
    "A passionate individual who always thrives to work on end to end products which develop sustainable and scalable social and technical systems to create impact.",
  resumeLink:
    "https://docs.google.com/document/d/1fpGzycrgZwwAlX2fhcHNcNeaHcaLEIZt_iA__Zhr9Hg/edit?usp=sharing",
  portfolio_repository: "https://github.com/sbieey",
  githubProfile: "https://github.com/sbieey",
};

const socialMediaLinks = [
  /* Your Social Media Link */
  // github: "https://github.com/ashutosh1919",
  // linkedin: "https://www.linkedin.com/in/ashutosh-hathidara-88710b138/",
  // gmail: "ashutoshhathidara98@gmail.com",
  // gitlab: "https://gitlab.com/ashutoshhathidara98",
  // facebook: "https://www.facebook.com/laymanbrother.19/",
  // twitter: "https://twitter.com/ashutosh_1919",
  // instagram: "https://www.instagram.com/layman_brother/"

  {
    name: "Github",
    link: "https://github.com/sbieey",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/sbieey/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },
  // {
  //   name: "YouTube",
  //   link: "https://youtube.com/c/DevSense19",
  //   fontAwesomeIcon: "fa-youtube", // Reference https://fontawesome.com/icons/youtube?style=brands
  //   backgroundColor: "#FF0000", // Reference https://simpleicons.org/?q=youtube
  // },
  {
    name: "Gmail",
    link: "mailto:brainbox.sb@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
  {
    name: "Twitter",
    link: "https://twitter.com/sbiieyy",
    fontAwesomeIcon: "fa-twitter", // Reference https://fontawesome.com/icons/twitter?style=brands
    backgroundColor: "#1DA1F2", // Reference https://simpleicons.org/?q=twitter
  },
  {
    name: "Facebook",
    link: "https://www.facebook.com/sbieey/",
    fontAwesomeIcon: "fa-facebook-f", // Reference https://fontawesome.com/icons/facebook-f?style=brands
    backgroundColor: "#1877F2", // Reference https://simpleicons.org/?q=facebook
  },
  {
    name: "Instagram",
    link: "https://www.instagram.com/sbieey/",
    fontAwesomeIcon: "fa-instagram", // Reference https://fontawesome.com/icons/instagram?style=brands
    backgroundColor: "#E4405F", // Reference https://simpleicons.org/?q=instagram
  },
];

const skills = {
  data: [
    // {
    //   title: "Data Science & AI",
    //   fileName: "DataScienceImg",
    //   skills: [
    //     "⚡ Developing highly scalable production ready models for various deeplearning and statistical use cases",
    //     "⚡ Experience of working with Computer Vision and NLP projects",
    //     "⚡ Complex quantitative modelling for dynamic forecasting and time series analysis",
    //   ],
    //   softwareSkills: [
    //     {
    //       skillName: "Tensorflow",
    //       fontAwesomeClassname: "logos-tensorflow",
    //       style: {
    //         backgroundColor: "transparent",
    //       },
    //     },
    //     {
    //       skillName: "Keras",
    //       fontAwesomeClassname: "simple-icons:keras",
    //       style: {
    //         backgroundColor: "white",
    //         color: "#D00000",
    //       },
    //     },
    //     {
    //       skillName: "PyTorch",
    //       fontAwesomeClassname: "logos-pytorch",
    //       style: {
    //         backgroundColor: "transparent",
    //       },
    //     },
    //     {
    //       skillName: "Python",
    //       fontAwesomeClassname: "ion-logo-python",
    //       style: {
    //         backgroundColor: "transparent",
    //         color: "#3776AB",
    //       },
    //     },
    //     {
    //       skillName: "Deeplearning",
    //       imageSrc: "deeplearning_ai_logo.png",
    //     },
    //   ],
    // },
    {
      title: "Full Stack Development",
      fileName: "FullStackImg",
      skills: [
        "⚡ Building responsive website front end using React-Redux and VueJs",
        "⚡ Developing mobile applications using Flutter And React Native",
        "⚡ Creating application backend in Node, Express and PHP",
      ],
      softwareSkills: [
        {
          skillName: "HTML5",
          fontAwesomeClassname: "simple-icons:html5",
          style: {
            color: "#E34F26",
          },
        },
        {
          skillName: "CSS3",
          fontAwesomeClassname: "fa-css3",
          style: {
            color: "#1572B6",
          },
        },
        {
          skillName: "Sass",
          fontAwesomeClassname: "simple-icons:sass",
          style: {
            color: "#CC6699",
          },
        },
        {
          skillName: "JavaScript",
          fontAwesomeClassname: "simple-icons:javascript",
          style: {
            backgroundColor: "#000000",
            color: "#F7DF1E",
          },
        },
        {
          skillName: "ReactJS",
          fontAwesomeClassname: "simple-icons:react",
          style: {
            color: "#61DAFB",
          },
        },
        {
          skillName: "NodeJS",
          fontAwesomeClassname: "simple-icons:nodejs",
          style: {
            color: "#993333ff",
          },
        },
        {
          skillName: "NestJS",
          fontAwesomeClassname: "simple-icons:nestjs",
          style: {
            color: "#339933",
          },
        },
        {
          skillName: "NPM",
          fontAwesomeClassname: "simple-icons:npm",
          style: {
            color: "#CB3837",
          },
        },
        {
          skillName: "Yarn",
          fontAwesomeClassname: "simple-icons:yarn",
          style: {
            color: "#2C8EBB",
          },
        },
        {
          skillName: "Flutter",
          fontAwesomeClassname: "simple-icons:flutter",
          style: {
            color: "#02569B",
          },
        },
        {
          skillName: "Laravel",
          fontAwesomeClassname: "simple-icons:laravel",
          style: {
            color: "#02569B",
          },
        },
        {
          skillName: "PHP",
          fontAwesomeClassname: "simple-icons:php",
          style: {
            color: "#02569B",
          },
        },
        {
          skillName: "Typescript",
          style: {
            color: "#02569B",
          },
          iconifyClass: "simple-icons:typescript",
        },
      ],
    },
    {
      title: "Cloud Infra-Architecture",
      fileName: "CloudInfraImg",
      skills: [
        "⚡ Experience working on multiple cloud platforms",
        "⚡ Hosting and maintaining websites on virtual machine instances along with integration of databases",
        "⚡ Deploying deep learning models on cloud to use on mobile devices",
        "⚡ Setting up streaming jobs from DB to Server or vice-versa on GCP and AWS",
      ],
      softwareSkills: [
        // {
        //   skillName: "GCP",
        //   fontAwesomeClassname: "simple-icons:googlecloud",
        //   style: {
        //     color: "#4285F4",
        //   },
        // },
        {
          skillName: "AWS",
          fontAwesomeClassname: "simple-icons:amazonaws",
          style: {
            color: "#FF9900",
          },
        },
        // {
        //   skillName: "Azure",
        //   fontAwesomeClassname: "simple-icons:microsoftazure",
        //   style: {
        //     color: "#0089D6",
        //   },
        // },
        {
          skillName: "Firebase",
          fontAwesomeClassname: "simple-icons:firebase",
          style: {
            color: "#FFCA28",
          },
        },
        {
          skillName: "PostgreSQL",
          fontAwesomeClassname: "simple-icons:postgresql",
          style: {
            color: "#336791",
          },
        },
        {
          skillName: "MongoDB",
          fontAwesomeClassname: "simple-icons:mongodb",
          style: {
            color: "#47A248",
          },
        },
        {
          skillName: "Docker",
          fontAwesomeClassname: "simple-icons:docker",
          style: {
            color: "#1488C6",
          },
        },
        // {
        //   skillName: "Kubernetes",
        //   fontAwesomeClassname: "simple-icons:kubernetes",
        //   style: {
        //     color: "#326CE5",
        //   },
        // },
      ],
    },
    // {
    //   title: "UI/UX Design",
    //   fileName: "DesignImg",
    //   skills: [
    //     "⚡ Designing highly attractive user interface for mobile and web applications",
    //     "⚡ Customizing logo designs and building logos from scratch",
    //     "⚡ Creating the flow of application functionalities to optimize user experience",
    //   ],
    //   softwareSkills: [
    //     {
    //       skillName: "Adobe XD",
    //       fontAwesomeClassname: "simple-icons:adobexd",
    //       style: {
    //         color: "#FF2BC2",
    //       },
    //     },
    //     {
    //       skillName: "Figma",
    //       fontAwesomeClassname: "simple-icons:figma",
    //       style: {
    //         color: "#F24E1E",
    //       },
    //     },
    //     {
    //       skillName: "Adobe Illustrator",
    //       fontAwesomeClassname: "simple-icons:adobeillustrator",
    //       style: {
    //         color: "#FF7C00",
    //       },
    //     },
    //     {
    //       skillName: "Inkscape",
    //       fontAwesomeClassname: "simple-icons:inkscape",
    //       style: {
    //         color: "#000000",
    //       },
    //     },
    //   ],
    // },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [
    // {
    //   siteName: "LeetCode",
    //   iconifyClassname: "simple-icons:leetcode",
    //   style: {
    //     color: "#F79F1B",
    //   },
    //   profileLink: "https://leetcode.com/layman_brother/",
    // },
    // {
    //   siteName: "HackerRank",
    //   iconifyClassname: "simple-icons:hackerrank",
    //   style: {
    //     color: "#2EC866",
    //   },
    //   profileLink: "https://www.hackerrank.com/layman_brother",
    // },
    // {
    //   siteName: "Codechef",
    //   iconifyClassname: "simple-icons:codechef",
    //   style: {
    //     color: "#5B4638",
    //   },
    //   profileLink: "https://www.codechef.com/users/ashutosh_1919",
    // },
    // {
    //   siteName: "Codeforces",
    //   iconifyClassname: "simple-icons:codeforces",
    //   style: {
    //     color: "#1F8ACB",
    //   },
    //   profileLink: "http://codeforces.com/profile/layman_brother",
    // },
    // {
    //   siteName: "Hackerearth",
    //   iconifyClassname: "simple-icons:hackerearth",
    //   style: {
    //     color: "#323754",
    //   },
    //   profileLink: "https://www.hackerearth.com/@ashutosh391",
    // },
    // {
    //   siteName: "Kaggle",
    //   iconifyClassname: "simple-icons:kaggle",
    //   style: {
    //     color: "#20BEFF",
    //   },
    //   profileLink: "https://www.kaggle.com/laymanbrother",
    // },
  ],
};

const degrees = {
  degrees: [
    {
      title: "Ecole Superieure d'Administration d'Economie (ESAE University)",
      subtitle: "B.S. in Computer Science",
      logo_path: "ESAE-uni.png",
      alt_name: "ESAE",
      duration: "2017 - 2020",
      descriptions: [
        "⚡ I have studied basic software engineering subjects like Algorithms, DBMS, OS, CA etc.",
        "⚡ Apart from this, I have done courses on  Cloud Computing and Full Stack Development.",
        // "⚡ I was selected for Merit cum Means Scholarship which is given to top 10% of students in college. I have received award from respected director for consistently best performance in academics.",
      ],
      website_link: "https://esaeuniversity.net/",
    },
    // {
    //   title: "Indiana University Bloomington",
    //   subtitle: "M.S. in Computer Science",
    //   logo_path: "iu_logo.png",
    //   alt_name: "Indiana University Bloomington",
    //   duration: "2021 - 2023",
    //   descriptions: [
    //     "⚡ I have taken varity of courses related to Artificial Intelligence which correspond to Explainable AI, Graph Machine Learning, Computer Vision etc.",
    //     "⚡ Apart from this, I have also done research assistantship. As part of it, I have worked on creating new algorithms in Graph ML and Network Science.",
    //     "⚡ During my time at university, I was also associated with multimedia department. As part of it, I have worked on some documentry films and interviews.",
    //   ],
    //   website_link: "https://www.indiana.edu/",
    // },
  ],
};

const certifications = {
  certifications: [
    {
      title: "Typescript in React: Get started",
      subtitle: "Coursera",
      logo_path: "coursera_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/records/BQVKW6XJPBWQ",
      alt_name: "Coursera",
      color_code: "#8C151599",
    },
    {
      title: "Introduction to Front-end Development with ReactJS",
      subtitle: "Deprecated Guided Projects",
      logo_path: "coursera_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/records/R9YZSMV7344V",
      alt_name: "Coursera",
      color_code: "#00000099",
    },
    // {
    //   title: "ML on GCP",
    //   subtitle: "- GCP Training",
    //   logo_path: "google_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/specialization/EB4VJARK8647",
    //   alt_name: "Google",
    //   color_code: "#0C9D5899",
    // },
    {
      title: "Developing Interpersonal Skills",
      subtitle: "IBM",
      logo_path: "ibm_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/records/583WFSTCS745",
      alt_name: "IBM",
      color_code: "#1F70C199",
    },
    // {
    //   title: "Big Data",
    //   subtitle: "- Kim Akers",
    //   logo_path: "microsoft_logo.png",
    //   certificate_link:
    //     "https://drive.google.com/file/d/164zKCFOsI4vGqokc-Qj-e_D00kLDHIrG/view",
    //   alt_name: "Microsoft",
    //   color_code: "#D83B0199",
    // },
    // {
    //   title: "Advanced Data Science",
    //   subtitle: "- Romeo Kienzler",
    //   logo_path: "ibm_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/BH2T9BRU87BH",
    //   alt_name: "IBM",
    //   color_code: "#1F70C199",
    // },
    // {
    //   title: "Advanced ML on GCP",
    //   subtitle: "- GCP Training",
    //   logo_path: "google_logo.png",
    //   certificate_link:
    //     "https://www.coursera.org/account/accomplishments/verify/5JZZM7TNQ2AV",
    //   alt_name: "Google",
    //   color_code: "#0C9D5899",
    // },
    {
      title: "Modern JavaScript: ES6 Basics",
      subtitle: "Deprecated Guided Projects",
      logo_path: "coursera_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/records/JXQXUUUTZ7YX",
      alt_name: "Coursera",
      color_code: "#00000099",
    },
    {
      title: "Fullstack Development",
      subtitle: "University of Illinois Urbana-Champaign",
      logo_path: "coursera_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/records/JXQXUUUTZ7YX",
      alt_name: "Coursera",
      color_code: "#2A73CC",
    },
    // {
    //   title: "Kuberenetes on GCP",
    //   subtitle: "- Qwiklabs",
    //   logo_path: "gcp_logo.png",
    //   certificate_link:
    //     "https://google.qwiklabs.com/public_profiles/e4d5a92b-faf6-4679-a70b-a9047c0cd750",
    //   alt_name: "GCP",
    //   color_code: "#4285F499",
    // },
    {
      title: "Cloud Networking",
      subtitle: "University of Illinois Urbana-Champaign",
      logo_path: "coursera_logo.png",
      certificate_link:
        "https://www.coursera.org/account/accomplishments/records/9ZLYXWSKLWPJ",
      alt_name: "University of Illinois Urbana-Champaign",
      color_code: "#FFBB0099",
    },
    // {
    //   title: "Cloud Architecture",
    //   subtitle: "- Qwiklabs",
    //   logo_path: "gcp_logo.png",
    //   certificate_link:
    //     "https://google.qwiklabs.com/public_profiles/5fab4b2d-be6f-408c-8dcb-6d3b58ecb4a2",
    //   alt_name: "GCP",
    //   color_code: "#4285F499",
    // },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Work, Internship and Volunteership",
  description:
    "I am a  Senior Full-Stack Software Engineer with expertise in backend development, frontend development, cloud infrastructure, and system architecture. I have worked with startups and growing companies, designing and developing scalable applications and robust software solutions using technologies such as Node.js, TypeScript, NestJS, Laravel, React, Flutter, and cloud platforms. I enjoy solving complex technical challenges, optimizing system performance, and building products that deliver real value. I am passionate about continuous learning, collaborating with development teams, and creating innovative technology solutions.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Senior Software Engineer",
          company: "EidInthePark",
          company_url: "https://eidinthepark.uk",
          logo_path: "eidinthepark.png",
          duration: "Nov 2026 - Present",
          location: "London, United Kingdom",
          description:
            "At Eid in the Park, I’m currently serving as a Senior Software Engineer, leading critical engineering initiatives that enhance our platform’s scalability, performance, and user experience. My work involves close collaboration with product and design teams to architect, build, and deploy new features, while also maintaining and optimizing our existing codebase. I focus on implementing robust backend solutions, improving system architecture, and ensuring code quality through best practices and code reviews.",
          color: "#0F62FE",
        },
        {
          title: "Senior Software Engineer and DevOps Engineer",
          company: "ChopShop",
          company_url: "https://thechopshop.uk",
          logo_path: "chopshoplogo.png",
          duration: "Mar 2024 - Present",
          location: "London, United Kingdom",
          description:
            "Leading the backend, frontend, and mobile engineering efforts, while driving the system's architecture to ensure scalability, high performance, reliability, and maintainability.",
          color: "#0F62FE",
        },
        {
          title: "Backend Engineer and Technical Lead",
          company: "Walksofdubai",
          company_url: "https://Walksofdubai.com",
          logo_path: "walksofdubailogo.png",
          duration: "Nov 2025 - Present",
          location: "Dubai, United Arab Emirates",
          description:
            "Leading backend development for scalable web applications in an agile environment. Designed application architectures, translated business requirements into technical solutions, implemented secure coding standards, optimized system performance, and collaborated with cross-functional teams to deliver high-quality software.",
          color: "#0F62FE",
        },
        {
          title: "Backend Team Lead and Architect",
          company: "Traview",
          company_url: "https://api.traviewzon.com",
          logo_path: "trav_log.png",
          duration: "Mar 2024 - Present",
          location: "London, United Kingdom",
          description:
            "Leading backend development for scalable web applications in an agile environment. Designed application architectures, translated business requirements into technical solutions, implemented secure coding standards, optimized system performance, and collaborated with cross-functional teams to deliver high-quality software.",
          color: "#0F62FE",
        },
        {
          title: "Senior Backend Developer",
          company: "AsQiu",
          company_url: "",
          logo_path: "asqiulogo.png",
          duration: "Mar 2024 - Present",
          location: "London, United Kingdom",
          description:
            "Leading backend development for scalable web applications in an agile environment. Designed application architectures, translated business requirements into technical solutions, implemented secure coding standards, optimized system performance, and collaborated with cross-functional teams to deliver high-quality software.",
          color: "#0F62FE",
        },
        {
          title: "Full Stack Developer",
          company: "Medina House Project",
          company_url: "",
          logo_path: "manOnTable.svg",
          duration: "Mar 2024 - Present",
          location: "Brighton, United Kingdom",
          description:
            "Developed modern web applications with reusable components and scalable architecture. Improved testing strategies, reduced bugs, optimized performance, and built responsive user interfaces while maintaining clean, well-tested code.",
          color: "#00A86B",
        },
        {
          title: "Backend Developer",
          company: "XPLORA+",
          company_url: "",
          logo_path: "xploralogo.jpeg",
          duration: "Oct 2023 - Present",
          location: "London, United Kingdom",
          description:
            "Built secure RESTful APIs, managed SQL databases, evaluated technical feasibility, migrated production features, and collaborated with frontend teams to deliver scalable backend services in an agile development environment.",
          color: "#6F42C1",
        },
        {
          title: "Backend Developer • Project Manager • Frontend Developer",
          company: "Qualibyte",
          company_url: "https://getqualibyte.com",
          logo_path: "Qualibyte2Asset 3.svg",
          duration: "Nov 2021 - Present",
          location: "Nigeria",
          description:
            "Led backend development and system architecture while managing project delivery. Designed scalable APIs, maintained server infrastructure, coordinated cross-functional teams, collaborated with UX designers, and ensured high code quality throughout the software development lifecycle.",
          color: "#FF6B35",
        },
      ],
    },
    {
      title: "Internships",
      experiences: [
        {
          title: "Software Manager",
          company: "Zakrina Design LTD",
          company_url: "",
          logo_path: "bifoundlogo.avif",
          duration: "Jul 2015 - Dec 2018",
          location: "Brighton, United Kingdom",
          description:
            "Managed software development teams, coordinated project planning and delivery, mentored developers, implemented coding standards, collaborated with stakeholders, and oversaw the successful deployment and maintenance of software solutions.",
          color: "#8E44AD",
        },
        {
          title: "Software Engineer",
          company: "Kontec Digital System",
          company_url: "",
          logo_path: "manOnTable.svg",
          duration: "Jun 2017 - Dec 2019",
          location: "Kaduna, Nigeria",
          description:
            "Designed and developed a Hospital Management System using Visual Basic, PHP, JavaScript, HTML, CSS, and Access Database. Built secure backend services, integrated databases, enhanced application performance, and participated in the full software development lifecycle.",
          color: "#2A9D8F",
        },
        {
          title: "Content Creator",
          company: "BiFound Ltd",
          company_url: "https://www.bifound.co.uk/",
          logo_path: "bifoundlogo.avif",
          duration: "Jul 2020 - Dec 2021",
          location: "Brighton, United Kingdom",
          description:
            "Developed content strategies, produced engaging digital content, collaborated with marketing and design teams, and optimized content performance while maintaining consistent brand messaging.",
          color: "#E63946",
        },
        {
          title: "Software Engineer Intern",
          company: "BiFound",
          company_url: "https://www.bifound.co.uk/",
          logo_path: "bifoundlogo.avif",
          duration: "Jul 2018 - Jun 2020",
          location: "Brighton, United Kingdom",
          description:
            "Developed a custom search engine using PHP, SQL, HTML, CSS, and JavaScript. Built responsive interfaces, optimized database queries, implemented search functionality, debugged applications, and collaborated with senior engineers on new features.",
          color: "#1D3557",
        },
      ],
    },
    // {
    //   title: "Volunteerships",
    //   experiences: [
    //     {
    //       title: "Google Explore ML Facilitator",
    //       company: "Google",
    //       company_url: "https://about.google/",
    //       logo_path: "google_logo.png",
    //       duration: "June 2019 - April 2020",
    //       location: "Hyderabad, Telangana",
    //       description:
    //         "Explore Machine Learning (ML) is a Google-sponsored program for university students to get started with Machine Learning. The curriculum offers 3 tracks of ML Content (Beginner, Intermediate, Advanced) and relies on university student facilitators to train other students on campus and to build opensource projects under this program.",
    //       color: "#4285F4",
    //     },
    //     {
    //       title: "Microsoft Student Partner",
    //       company: "Microsoft",
    //       company_url: "https://www.microsoft.com/",
    //       logo_path: "microsoft_logo.png",
    //       duration: "Aug 2019 - May 2020",
    //       location: "Hyderabad, Telangana",
    //       description:
    //         "Microsoft Student Partner is a program for university students to lead the awareness and use of Cloud especially Azure tools in the development of their projects and startups. Under this program, I have organised hands on workshops and seminars to teach Cloud Computing concepts to students.",
    //       color: "#D83B01",
    //     },
    //     {
    //       title: "Mozilla Campus Captain",
    //       company: "Mozilla",
    //       company_url: "https://www.mozilla.org/",
    //       logo_path: "mozilla_logo.png",
    //       duration: "Oct 2019 - May 2020",
    //       location: "Kurnool, Andhra Pradesh",
    //       description:
    //         "My responsibility for this program was to create opensource environment in college and in the city. We have organised multiple hackathons on the problems collected by ordinary people from Kurnool city. We have build opensource community of our own college. The community is available at dsc_iiitdmk on github.",
    //       color: "#000000",
    //     },
    //     {
    //       title: "Developer Students Club Member",
    //       company: "DSC IIITDM Kurnool",
    //       company_url:
    //         "https://www.linkedin.com/company/developer-students-club-iiitdm-kurnool",
    //       logo_path: "dsc_logo.png",
    //       duration: "Jan 2018 - May 2020",
    //       location: "Kurnool, Andhra Pradesh",
    //       description:
    //         "We have well established developer club in college which is directly associated with Google Developers. We have developed many interdisciplinary projects under the membership of this club. We have organised workshops and activities on Android Application Development, Flutter and React JS.",
    //       color: "#0C9D58",
    //     },
    //     {
    //       title: "Developer Program Member",
    //       company: "Github",
    //       company_url: "https://github.com/",
    //       logo_path: "github_logo.png",
    //       duration: "July 2019 - PRESENT",
    //       location: "Work From Home",
    //       description:
    //         "I am actively contributing to many opensource projects. I have contributed to projects of organisations like Tensorflow, Uber, Facebook, Google, Scikit-learn, Kiwix, Sympy, Python, NVLabs, Fossasia, Netrack, Keras etc. These contributions include bug fixes, feature requests and formulating proper documentation for project.",
    //       color: "#181717",
    //     },
    //   ],
    // },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "My projects makes use of vast variety of latest technology tools. My best experience is to create Data Science projects and deploy them to web applications using cloud infrastructure.",
  avatar_image_path: "projects_image.svg",
};

const publicationsHeader = {
  title: "Publications",
  description:
    "I have worked on and published a few research papers and publications of my own.",
  avatar_image_path: "projects_image.svg",
};

const publications = {
  data: [
    // {
    //   id: "MDEwOlJlcG9zaXRvcnkyNDU0NjcyNzQ=",
    //   name: "Artificial Intelligence Paper",
    //   createdAt: "2020-03-06T16:26:54Z",
    //   description: "Paper Written on Artificial Intelligence published in xyz ",
    //   url:
    //     "https://www.andrewng.org/publications/building-high-level-features-using-large-scale-unsupervised-learning/",
    // },
    // {
    //   id: "MDEwOlJlcG9zaXRvcnkyNDU0NjcyNzi=",
    //   name: "Artificial Intelligence Paper",
    //   createdAt: "2020-03-06T16:26:54Z",
    //   description: "Paper Written on Artificial Intelligence published in xyz ",
    //   url:
    //     "https://www.andrewng.org/publications/building-high-level-features-using-large-scale-unsupervised-learning/",
    // },
    // {
    //   id: "MDEwOlJlcG9zaXRvcnkyNDU0NjcyNze=",
    //   name: "Artificial Intelligence Paper",
    //   createdAt: "2020-03-06T16:26:54Z",
    //   description: "Paper Written on Artificial Intelligence published in xyz ",
    //   url:
    //     "https://www.andrewng.org/publications/building-high-level-features-using-large-scale-unsupervised-learning/",
    // },
    // {
    //   id: "MDEwOlJlcG9zaXRvcnkyNDU0NjcyNzt=",
    //   name: "Artificial Intelligence Paper",
    //   createdAt: "2020-03-06T16:26:54Z",
    //   description: "Paper Written on Artificial Intelligence published in xyz ",
    //   url:
    //     "https://www.andrewng.org/publications/building-high-level-features-using-large-scale-unsupervised-learning/",
    // },
    // {
    //   id: "MDEwOlJlcG9zaXRvcnkyNDU0NjcyNzb=",
    //   name: "Artificial Intelligence Paper",
    //   createdAt: "2020-03-06T16:26:54Z",
    //   description: "Paper Written on Artificial Intelligence published in xyz ",
    //   url:
    //     "https://www.andrewng.org/publications/building-high-level-features-using-large-scale-unsupervised-learning/",
    // },
  ],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "contactMail.png",
    description:
      "I am available on almost every social media. You can message me, I will reply within 24 hours. I can help you with React, Android, Cloud and Opensource Development.",
  },
  blogSection: {
    title: "About Me",
    subtitle:
      "Hello! I am Muhammad Kabir Suleiman, A Software Engineer with almost a decade of experience in Software Development and Project Management,I am adept in designing and developing applications as well as servers and database that make up the foundational structure of a website.I am capable of ensuring quality and scalable responsiveness of an application and i am seeking to utilize acquired skills to contribute towards organizational growth and development.",
    link: "https://wa.me/+2349030625087?text=Hey%20Sbieey",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "Abuja, Nigeria",
    locality: "Middle Belt",
    country: "Nigeria",
    region: "Abuja",
    postalCode: "385520",
    streetAddress: "Gana street maitama",
    avatar_image_path: "address_image.svg",
    location_map_link:
      "https://www.google.com/maps/place/Damaturu+Rd,+Kakuri+800283,+Kaduna/@10.5082174,7.4330912,17z/data=!3m1!4b1!4m6!3m5!1s0x104d356117ea6701:0xd1a920d272c7723!8m2!3d10.5082174!4d7.4356661!16s%2Fg%2F1tv57v9p?hl=en&entry=ttu",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publicationsHeader,
  publications,
  contactPageData,
};
