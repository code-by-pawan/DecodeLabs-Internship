const User = require('../models/user.model');
const Item = require('../models/item.model');

const seedDatabase = async () => {
  try {
    const userCount = await User.countDocuments({});
    
    if (userCount > 0) {
      console.log('Database already initialized. Skipping seeder.');
      return;
    }

    console.log('No users found. Seeding demo profiles and tasks...');

    // 1. Create Demo Admin
    const adminUser = new User({
      name: 'System Admin',
      email: 'admin@auratasks.io',
      password: 'admin123', // Will be automatically hashed pre-save
      avatar: 'avatar-2',
      role: 'admin',
    });
    await adminUser.save();

    // 2. Create Demo User
    const demoUser = new User({
      name: 'Jane Doe',
      email: 'user@auratasks.io',
      password: 'user123', // Will be automatically hashed pre-save
      avatar: 'avatar-5',
      role: 'user',
    });
    await demoUser.save();

    console.log('Demo profiles registered:');
    console.log('  Admin: admin@auratasks.io | password: admin123');
    console.log('  User:  user@auratasks.io  | password: user123');

    // 3. Create Sample Tasks for Admin
    const adminTasks = [
      {
        title: 'Refactor express routing schemas',
        description: 'Clean controller definitions and split routers into submodules for modularity.',
        category: 'feature',
        status: 'completed',
        priority: 'medium',
        owner: adminUser._id,
      },
      {
        title: 'Optimize MongoDB compound text indexes',
        description: 'Audit query latencies for search parameters and add compound indexes.',
        category: 'bug',
        status: 'in-progress',
        priority: 'high',
        owner: adminUser._id,
      },
      {
        title: 'Integrate Tailwind v3.4 classes',
        description: 'Verify visual utility rendering on dark mode settings.',
        category: 'design',
        status: 'todo',
        priority: 'low',
        owner: adminUser._id,
      },
    ];

    // 4. Create Sample Tasks for User
    const userTasks = [
      {
        title: 'Draft landing hero layout outlines',
        description: 'Prepare mockup screen flows inspired by Linear and Vercel dashboards.',
        category: 'design',
        status: 'completed',
        priority: 'high',
        owner: demoUser._id,
      },
      {
        title: 'Write project presentation slides',
        description: 'Create slide contents showing the MVC server architecture, REST endpoints, and Framer Motion micro-interactions.',
        category: 'marketing',
        status: 'in-progress',
        priority: 'medium',
        owner: demoUser._id,
      },
      {
        title: 'Verify token expiration headers',
        description: 'Write integration script to check 401 client interceptors logout routes.',
        category: 'feature',
        status: 'todo',
        priority: 'low',
        owner: demoUser._id,
      },
    ];

    await Item.insertMany([...adminTasks, ...userTasks]);
    console.log('Sample tasks inserted successfully.');
    
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
  }
};

module.exports = seedDatabase;
