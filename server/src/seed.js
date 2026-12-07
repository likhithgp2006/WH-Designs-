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
    phone: '',
    email: 'witcherdesigne@gmail.com',
    languages: ['English'],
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
    languages: ['Kannada', 'Hindi'],
    socialLinks: {
      instagram: 'https://www.instagram.com/itz_anoop_ca',
    },
    order: 2,
  },
  {
    name: 'Ayush Chinchu',
    role: 'Co-Ordinator',
    position: 'assistant-designer',
    photoUrl: '/assets/team/designer1.jpg',
    bio: 'Coordinates client requirements, project schedules, and design execution across bus exterior graphics, vehicle wraps, and branding layouts.',
    phone: '7975570965',
    email: 'witcherdesigne@gmail.com',
    languages: ['Tamil', 'Malayalam'],
    socialLinks: {
      instagram: 'https://www.instagram.com/__ayushhhh___289',
    },
    order: 3,
  },
];

const seedDB = async (auto = false) => {
  try {
    const existingAdmin = await User.findOne({ email: 'admin@whdesigns.com' });

    // 1. Ensure exactly ONE Master Admin exists
    if (!existingAdmin) {
      console.log('[Seed] Creating single Master Admin user...');
      await User.create({
        name: 'WH Designs Admin',
        email: 'admin@whdesigns.com',
        password: 'Admin@123',
        role: 'admin',
        loginAttempts: 0,
        lockUntil: null,
      });
      console.log('[Seed] Single Admin created: admin@whdesigns.com (Password: Admin@123)');
    } else {
      // Reset any lockout and ensure admin is ready
      existingAdmin.loginAttempts = 0;
      existingAdmin.lockUntil = null;
      await existingAdmin.save();
      console.log('[Seed] Single Admin verified & active: admin@whdesigns.com');
    }

    // Clean up any extra admin users to maintain strictly ONE admin
    const deletedExtra = await User.deleteMany({ email: { $ne: 'admin@whdesigns.com' } });
    if (deletedExtra.deletedCount > 0) {
      console.log(`[Seed] Purged ${deletedExtra.deletedCount} redundant accounts. Single admin protocol enforced.`);
    }

    const teamCount = await Team.countDocuments();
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
module.exports.officialTeam = officialTeam;

if (require.main === module) {
  require('dotenv').config();
  const connectDB = require('./config/db');
  connectDB().then(() => {
    seedDB();
  });
}
