const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Course = require('./models/Course');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/alchemist')
  .then(() => console.log('MongoDB Connected for Seeding'))
  .catch(err => console.log(err));

const courses = [
  // Data Science
  {
    title: 'IBM Data Science Professional Certificate',
    description: 'Master data science, learn Python & SQL, analyze & visualize data, build machine learning models.',
    difficulty: 'Beginner',
    duration: 100,
    platform: 'Coursera',
    url: 'https://www.coursera.org/professional-certificates/ibm-data-science',
    category: 'Data Science'
  },
  {
    title: 'Data Science: R Basics',
    description: 'Build a foundation in R and learn how to wrangle, analyze, and visualize data.',
    difficulty: 'Beginner',
    duration: 16,
    platform: 'edX',
    url: 'https://www.edx.org/course/data-science-r-basics',
    category: 'Data Science'
  },
  {
    title: 'Python for Data Science and Machine Learning Bootcamp',
    description: 'Learn how to use NumPy, Pandas, Seaborn, Matplotlib, Plotly, Scikit-Learn, Machine Learning, Tensorflow, and more!',
    difficulty: 'Intermediate',
    duration: 25,
    platform: 'Udemy',
    url: 'https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/',
    category: 'Data Science'
  },
  {
    title: 'Advanced Data Science with IBM',
    description: 'Become an IBM-certified Advanced Data Scientist. Learn machine learning and deep learning applications.',
    difficulty: 'Advanced',
    duration: 60,
    platform: 'Coursera',
    url: 'https://www.coursera.org/specializations/advanced-data-science-ibm',
    category: 'Data Science'
  },
  
  // Machine Learning
  {
    title: 'Machine Learning Specialization (Stanford)',
    description: 'Broad introduction to machine learning, datamining, and statistical pattern recognition.',
    difficulty: 'Beginner',
    duration: 80,
    platform: 'Coursera',
    url: 'https://www.coursera.org/specializations/machine-learning-introduction',
    category: 'Machine Learning'
  },
  {
    title: 'Deep Learning Specialization',
    description: 'Build and train deep neural networks, identify key architecture parameters, implement vectorized neural networks.',
    difficulty: 'Intermediate',
    duration: 120,
    platform: 'Coursera',
    url: 'https://www.coursera.org/specializations/deep-learning',
    category: 'Machine Learning'
  },
  {
    title: 'Machine Learning A-Z™: AI, Python & R',
    description: 'Learn to create Machine Learning Algorithms in Python and R from two Data Science experts.',
    difficulty: 'Beginner',
    duration: 44,
    platform: 'Udemy',
    url: 'https://www.udemy.com/course/machinelearning/',
    category: 'Machine Learning'
  },
  {
    title: 'TensorFlow Developer Certificate in 2023: Zero to Mastery',
    description: 'Learn TensorFlow and Deep Learning to pass the TensorFlow Developer Certification Exam.',
    difficulty: 'Advanced',
    duration: 64,
    platform: 'Udemy',
    url: 'https://www.udemy.com/course/complete-machine-learning-and-data-science-zero-to-mastery/',
    category: 'Machine Learning'
  },

  // Web Development
  {
    title: 'The Web Developer Bootcamp',
    description: 'The only course you need to learn web development - HTML, CSS, JS, Node, and More!',
    difficulty: 'Beginner',
    duration: 63,
    platform: 'Udemy',
    url: 'https://www.udemy.com/course/the-web-developer-bootcamp/',
    category: 'Web Development'
  },
  {
    title: 'CS50\'s Web Programming with Python and JavaScript',
    description: 'Dive more deeply into the design and implementation of web apps with Python, JavaScript, and SQL.',
    difficulty: 'Intermediate',
    duration: 120,
    platform: 'edX',
    url: 'https://www.edx.org/course/cs50s-web-programming-with-python-and-javascript',
    category: 'Web Development'
  },
  {
    title: 'Full-Stack Web Development with React',
    description: 'Learn front-end and hybrid mobile development, with server-side support, for implementing a multi-platform solution.',
    difficulty: 'Intermediate',
    duration: 80,
    platform: 'Coursera',
    url: 'https://www.coursera.org/specializations/full-stack-react',
    category: 'Web Development'
  },
  {
    title: 'Next.js 14 & React - The Complete Guide',
    description: 'Learn NextJS from the ground up and build fullstack ReactJS + NextJS apps with the App Router.',
    difficulty: 'Advanced',
    duration: 31,
    platform: 'Udemy',
    url: 'https://www.udemy.com/course/nextjs-react-the-complete-guide/',
    category: 'Web Development'
  },

  // UI/UX Design
  {
    title: 'Google UX Design Professional Certificate',
    description: 'Start your career as a UX designer. Build wireframes and prototypes, conduct user research.',
    difficulty: 'Beginner',
    duration: 240,
    platform: 'Coursera',
    url: 'https://www.coursera.org/professional-certificates/google-ux-design',
    category: 'UI/UX Design'
  },
  {
    title: 'Complete Web & Mobile Designer in 2023: UI/UX, Figma',
    description: 'Learn UI/UX design from scratch to a hired Web Designer using Figma.',
    difficulty: 'Beginner',
    duration: 27,
    platform: 'Udemy',
    url: 'https://www.udemy.com/course/complete-web-designer-mobile-designer-zero-to-mastery/',
    category: 'UI/UX Design'
  },
  {
    title: 'UX Design Fundamentals',
    description: 'Learn the fundamentals of User Experience (UX) Research and Design from a professional.',
    difficulty: 'Intermediate',
    duration: 13,
    platform: 'Coursera',
    url: 'https://www.coursera.org/learn/ux-design-fundamentals',
    category: 'UI/UX Design'
  }
];

const seedDB = async () => {
  try {
    await Course.deleteMany({});
    console.log('Courses cleared');
    await Course.insertMany(courses);
    console.log('Database seeded with 15 courses!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
