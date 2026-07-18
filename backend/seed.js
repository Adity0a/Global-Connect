const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

const User = require('./models/User');
const Post = require('./models/Post');
const Job = require('./models/Job');
const Message = require('./models/Message');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await User.deleteMany({});
    await Post.deleteMany({});
    await Job.deleteMany({});
    await Message.deleteMany({});
    console.log('Cleared existing data.');

    // --- Create Users ---
    const password = await bcrypt.hash('password123', 10);
    const usersData = [
      {
        name: 'Aditya Singh',
        email: 'aditya@example.com',
        password,
        bio: 'Passionate Fullstack Developer dedicated to building scalable web applications and exploring new technologies. Expert in MERN stack and cloud architecture.',
        job: 'Senior Software Engineer',
        company: 'Tech Solutions Inc.',
        location: 'New Delhi, India',
        skills: ['React', 'Node.js', 'MongoDB', 'Express', 'AWS', 'Docker'],
        profilePic: 'https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg'
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        password,
        bio: 'Backend enthusiast focused on high-performance systems and microservices architecture. Lifelong learner and open-source contributor.',
        job: 'Backend Engineer',
        company: 'DataFlow Systems',
        location: 'New York, USA',
        skills: ['Node.js', 'Express', 'Redis', 'PostgreSQL', 'Python'],
        profilePic: 'https://img.freepik.com/free-photo/handsome-confident-smiling-man-with-hands-crossed-chest_176420-18743.jpg'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password,
        bio: 'Creative UI/UX Designer with a mission to design intuitive and beautiful user interfaces that solve real-world problems.',
        job: 'Lead Product Designer',
        company: 'Creative Studio',
        location: 'San Francisco, USA',
        skills: ['Figma', 'Adobe XD', 'React', 'CSS/Tailwind', 'Prototyping'],
        profilePic: 'https://img.freepik.com/free-photo/lifestyle-people-emotions-concept-close-up-young-dreamy-smiling-girl-pointing-fingers-up-showing-advertisement-standing-white-background_1258-58832.jpg'
      },
      {
        name: 'Alice Johnson',
        email: 'alice@example.com',
        password,
        bio: 'Talent Acquisition specialist passionate about connecting great people with great opportunities. Strategic thinker and team builder.',
        job: 'HR Manager',
        company: 'Global Talent Corp',
        location: 'London, UK',
        skills: ['Strategic Hiring', 'Conflict Resolution', 'Employee Engagement', 'Communication'],
        profilePic: 'https://img.freepik.com/free-photo/portrait-smiling-charming-young-woman-with-blond-hair-looking-camera-with-joyful-expression-isolated-against-pink-background_273609-25807.jpg'
      },
      {
        name: 'Bob Wilson',
        email: 'bob@example.com',
        password,
        bio: 'Cloud Architect specializing in automated deployments and robust infrastructure management. Kubernetes and Terraform expert.',
        job: 'DevOps Engineer',
        company: 'CloudScale Technologies',
        location: 'Austin, Texas',
        skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
        profilePic: 'https://img.freepik.com/free-photo/business-concept-portrait-handsome-business-man-holding-digital-tablet-isolated-white-background_1258-204.jpg'
      },
      {
        name: 'Charlie Brown',
        email: 'charlie@example.com',
        password,
        bio: 'Data Scientist with a focus on machine learning and predictive analytics. Turning complex data into actionable insights.',
        job: 'AI Research Scientist',
        company: 'Neural Networks Lab',
        location: 'Boston, USA',
        skills: ['Python', 'TensorFlow', 'PyTorch', 'SQL', 'Data Visualization'],
        profilePic: 'https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg'
      }
    ];

    const users = await User.insertMany(usersData);
    console.log(`Inserted ${users.length} users.`);

    // --- Create Posts ---
    const postsData = [
      { user: users[0]._id, content: 'Excited to start my new journey in tech!', likes: [], comments: [] },
      { user: users[1]._id, content: 'Just finished a deep dive into Node.js performance tuning.', likes: [{ user: users[0]._id }], comments: [] },
      { user: users[2]._id, content: 'Design is not just what it looks like, it is how it works.', likes: [], comments: [{ user: users[1]._id, text: 'Totally agree!' }] },
      { user: users[3]._id, content: 'We are hiring! Looking for talented developers.', likes: [{ user: users[4]._id }], comments: [] },
      { user: users[4]._id, content: 'Kubernetes is complex but powerful. Here are my tips...', likes: [], comments: [] },
      { user: users[5]._id, content: 'The future of AI is bright. Generative models are changing the world.', likes: [{ user: users[0]._id }, { user: users[2]._id }], comments: [] }
    ];

    const posts = await Post.insertMany(postsData);
    console.log(`Inserted ${posts.length} posts.`);

    // --- Create Jobs ---
    const jobsData = [
      { title: 'Frontend Developer', description: 'Experience with React and Tailwind CSS.', skills: ['React', 'Tailwind'], location: 'Remote', postedBy: users[3]._id, status: 'open' },
      { title: 'Node.js Backend Engineer', description: 'Looking for experts in microservices.', skills: ['Node', 'Express', 'Microservices'], location: 'Hybrid', postedBy: users[3]._id, status: 'open' },
      { title: 'Product Designer', description: 'Create beautiful and functional UIs.', skills: ['Figma', 'Sketch'], location: 'San Francisco', postedBy: users[3]._id, status: 'open' },
      { title: 'DevOps Engineer', description: 'Manage our AWS infrastructure.', skills: ['AWS', 'Terraform'], location: 'London', postedBy: users[4]._id, status: 'open' },
      { title: 'Data Scientist', description: 'Analyze large datasets and build models.', skills: ['Python', 'SQL'], location: 'Remote', postedBy: users[5]._id, status: 'open' },
      { title: 'HR Associate', description: 'Help us grow our team.', skills: ['HR', 'Sourcing'], location: 'Delhi', postedBy: users[0]._id, status: 'open' }
    ];

    const jobs = await Job.insertMany(jobsData);
    console.log(`Inserted ${jobs.length} jobs.`);

    // --- Create Messages ---
    const messagesData = [
      { sender: users[0]._id, receiver: users[1]._id, message: 'Hey John, loved your post about Node.js!' },
      { sender: users[1]._id, receiver: users[0]._id, message: 'Thanks Aditya! Happy to discuss further.' },
      { sender: users[3]._id, receiver: users[2]._id, message: 'Hi Jane, are you interested in a design role?' },
      { sender: users[2]._id, receiver: users[3]._id, message: 'Yes Alice, I would love to hear more.' },
      { sender: users[4]._id, receiver: users[5]._id, message: 'Charlie, do you have any resources on AI in DevOps?' },
      { sender: users[5]._id, receiver: users[4]._id, message: 'Sure Bob, I will send some papers over.' }
    ];

    const messages = await Message.insertMany(messagesData);
    console.log(`Inserted ${messages.length} messages.`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
