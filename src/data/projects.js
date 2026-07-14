export const projects = [
  {
    id: 1,
    featured: true,

    title: 'Red Drop - Blood Donation System',

    image: '/images/project11.PNG',

    shortDescription:
      'A complete blood donation management platform with donor, volunteer, and admin dashboards.',

    overview:
      'Red Drop is a full-stack blood donation management system that connects donors with recipients. The platform provides role-based dashboards, blood request management, donor search functionality, and Stripe-powered funding support for organizations.',

    features: [
      'Role-based authentication (Admin, Donor, Volunteer)',
      'Blood donation request management',
      'Donor search and filtering',
      'Admin dashboard analytics',
      'Content management system',
      'Stripe funding integration',
      'Responsive design',
    ],

    challenges: [
      'Managing multiple user roles and permissions',
      'Implementing secure donation request workflows',
      'Integrating Stripe payment functionality',
    ],

    improvements: [
      'Real-time notifications',
      'Location-based donor matching',
      'Mobile application support',
    ],

    live: 'https://blood-donation-59bc0.web.app/',

    github: 'https://github.com/CodeXMehedi/blood-donation-clientside.git',

    tech: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Tailwind CSS',
      'Firebase',
      'Stripe',
    ],
  },

  {
    id: 2,
    featured: true,

    title: 'Kindora - Caregiver Booking Platform',

    image: '/images/project12.PNG',

    shortDescription:
      'A caregiving service booking platform for babies, seniors, and special-needs individuals.',

    overview:
      'Kindora is a modern caregiving platform where users can discover professional caregivers and book services for babies, seniors, post-surgery patients, and individuals with special needs.',

    features: [
      'Secure authentication with NextAuth',
      'Caregiver service listing',
      'Online booking system',
      'Role-based dashboard',
      'Booking management',
      'Responsive user interface',
      'Modern glassmorphism design',
    ],

    challenges: [
      'Implementing NextAuth authentication',
      'Handling booking data management',
      'Creating responsive dashboard layouts',
    ],

    improvements: [
      'Online payment gateway',
      'Review and rating system',
      'Real-time chat functionality',
    ],

    live: 'https://kindora-one.vercel.app/',

    github: 'https://github.com/CodeX',

    tech: ['Next.js', 'MongoDB', 'NextAuth.js', 'Tailwind CSS'],
  },

  {
    id: 3,
    featured: true,

    title: 'PawMart - Pet Adoption Platform',

    image: '/images/project10.PNG',

    shortDescription:
      'A pet adoption and marketplace platform connecting pets with loving homes.',

    overview:
      'PawMart is a pet adoption platform where users can browse available pets, submit adoption requests, purchase pet-related products, and manage their activities through a user-friendly dashboard.',

    features: [
      'Pet listing and management',
      'Pet adoption request system',
      'Pet product marketplace',
      'User dashboard',
      'Order management',
      'Authentication system',
      'Fully responsive design',
    ],

    challenges: [
      'Managing adoption request workflows',
      'Handling product and pet data simultaneously',
      'Building responsive user experiences',
    ],

    improvements: [
      'Online payment integration',
      'Pet health records',
      'Advanced search and filtering',
    ],

    live: 'https://petmart-pawmart.web.app/',

    github: 'https://github.com/CodeXMehedi/pawmart-server.git',

    tech: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Tailwind CSS',
      'Firebase',
    ],
  },

  {
    id: 4,
    featured: false,

    title: "Cat's Eye - Kids Toy Market",

    image: '/images/Capture9.PNG',

    shortDescription:
      'An online toy marketplace designed for educational and entertaining toys.',

    overview:
      'Cat’s Eye is a toy marketplace platform built to provide children with engaging, educational, and entertaining toys while offering a seamless shopping experience.',

    features: [
      'Toy product listing',
      'Category-based browsing',
      'Product details page',
      'Responsive design',
      'Authentication system',
      'Modern UI design',
    ],

    challenges: [
      'Organizing product categories efficiently',
      'Creating engaging user interfaces',
      'Managing responsive layouts',
    ],

    improvements: [
      'Shopping cart functionality',
      'Payment integration',
      'Customer reviews',
    ],

    live: 'https://kids-toys-market.web.app/',

    github: 'https://github.com/CodeXMehedi/Kids-Toys.git',

    tech: ['React', 'Tailwind CSS', 'Firebase'],
  },

  {
    id: 5,
    featured: false,

    title: 'Apps Galaxy - Apps Collection',

    image: '/images/project8.PNG',

    shortDescription:
      'A collection platform showcasing useful applications and tools.',

    overview:
      'Apps Galaxy is a web application that presents a curated collection of useful apps through a clean and interactive user interface.',

    features: [
      'Application showcase',
      'Interactive user interface',
      'Responsive design',
      'Dynamic content rendering',
    ],

    challenges: [
      'Managing multiple application data',
      'Designing a clean browsing experience',
    ],

    improvements: [
      'Search functionality',
      'App categorization',
      'User favorites system',
    ],

    live: 'https://roaring-smakager-82eb07.netlify.app/',

    github: 'https://github.com/CodeXMehedi/Apps-Galaxy.git',

    tech: ['JavaScript', 'React', 'Tailwind CSS'],
  },

  {
    id: 6,
    featured: false,

    title: 'CS Ticket System',

    image: '/images/project7.PNG',

    shortDescription: 'A customer support ticket management system.',

    overview:
      'CS Ticket System helps users submit and track support tickets through a simple and user-friendly interface.',

    features: [
      'Ticket creation',
      'Ticket tracking',
      'Status management',
      'Responsive interface',
    ],

    challenges: [
      'Managing ticket workflow',
      'Creating an intuitive user experience',
    ],

    improvements: [
      'Authentication system',
      'Admin dashboard',
      'Email notifications',
    ],

    live: 'https://dulcet-chaja-f07d63.netlify.app/',

    github: 'https://github.com/CodeXMehedi',

    tech: ['JavaScript', 'Tailwind CSS'],
  },

  {
    id: 7,
    featured: false,

    title: 'Emergency Hotline',

    image: '/images/project5.PNG',

    shortDescription:
      'An emergency hotline directory for quick access to important services.',

    overview:
      'Emergency Hotline provides users with instant access to emergency contact information through a clean and accessible interface.',

    features: [
      'Emergency service directory',
      'One-click contact access',
      'Responsive design',
      'Simple user interface',
    ],

    challenges: [
      'Organizing emergency data clearly',
      'Ensuring accessibility across devices',
    ],

    improvements: [
      'Location-based emergency contacts',
      'Search functionality',
      'Offline support',
    ],

    live: 'https://codexmehedi.github.io/Emergency-hotline/',

    github: 'https://github.com/CodeXMehedi/Emergency-hotline.git',

    tech: ['HTML', 'CSS', 'JavaScript'],
  },
];
