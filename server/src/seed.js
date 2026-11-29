const mongoose = require('mongoose');
const User = require('./models/User');
const Design = require('./models/Design');
const Enquiry = require('./models/Enquiry');
const Team = require('./models/Team');

// Official Team Members only
const officialTeam = [
  {
    name: 'Bisaj Gowda L',
    role: 'Manager',
    position: 'manager',
    photoUrl: '/assets/team/manager.jpg',
    bio: 'Handles client requirements, project planning, team coordination, and business operations. Ensures smooth execution and timely delivery of bus body graphic design projects.',
    phone: '8050734895',
    email: 'witcherdesigne@gmail.com',
    socialLinks: {
      instagram: 'https://www.instagram.com/bisaj_gowda18___',
    },
    order: 1,
  },
  {
    name: 'Anoop',
    role: 'Head Designer',
    position: 'head-designer',
    photoUrl: '/assets/team/designer2.jpg',
    bio: 'Specializes in creative bus body graphic designing. Creates attractive vehicle wraps, custom graphics, branding layouts, and eye-catching designs that give buses a unique appearance.',
    phone: '7975841156',
    email: 'witcherdesigne@gmail.com',
    socialLinks: {
      instagram: 'https://www.instagram.com/itz_anoop_ca',
    },
    order: 2,
  },
  {
    name: 'Ayush Chinchu',
    role: 'Assistant Designer',
    position: 'assistant-designer',
    photoUrl: '/assets/team/designer1.jpg',
    bio: 'Assists in creating and editing bus exterior graphics, vehicle wraps, and branding designs. Supports layout development, colour selection, and design execution.',
    phone: '7975570965',
    email: 'witcherdesigne@gmail.com',
    socialLinks: {
      instagram: 'https://www.instagram.com/__ayushhhh___289',
    },
    order: 3,
  },
];

const seedDB = async (auto = false) => {
  try {
    const userCount = await User.countDocuments();
    const teamCount = await Team.countDocuments();

    // 1. Ensure Admin User exists
    if (userCount === 0) {
      console.log('[Seed] Creating default Admin user...');
      await User.create({
        name: 'WH Designs Admin',
        email: 'admin@whdesigns.com',
        password: 'Admin@123',
        role: 'admin',
      });
      console.log('[Seed] Admin created: admin@whdesigns.com (Password: Admin@123)');
    }

    // 2. Ensure Official Team exists
    if (teamCount === 0) {
      console.log('[Seed] Seeding official team members...');
      await Team.insertMany(officialTeam);
      console.log(`[Seed] Successfully inserted ${officialTeam.length} team members!`);
    }

    // Note: All demo designs and enquiries removed so admin dashboard & website start completely fresh and realistic.

    if (!auto) {
      console.log('====================================================');
      console.log('  WH DESIGNS SEED COMPLETED SUCCESSFULLY!');
      console.log('  Tagline: WORK HITS DIFFERENT');
      console.log('  Admin Login: admin@whdesigns.com');
      console.log('  Password:    Admin@123');
      console.log('====================================================');
    }
  } catch (error) {
    console.error('[Seed] Error seeding database:', error);
    if (!auto) process.exit(1);
  }
};

module.exports = seedDB;

if (require.main === module) {
  require('dotenv').config();
  const connectDB = require('./config/db');
  connectDB().then(() => {
    seedDB();
  });
}
