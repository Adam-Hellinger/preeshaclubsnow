import { DataSource } from 'typeorm';
import { config } from 'dotenv';
import * as bcrypt from 'bcrypt';
import { join } from 'path';

config();

// Institutions data
const institutionsData = [
  {
    name: 'Lake Travis High School',
    slug: 'lake-travis-hs',
    description: 'Lake Travis High School is a public high school located in Austin, Texas. Home of the Cavaliers!',
    logo: '/assets/ltlogo.png',
    domain: 'ltisdschools.org',
  },
  {
    name: 'Westlake High School',
    slug: 'westlake-hs',
    description: 'Westlake High School is a public high school in Austin, Texas. Home of the Chaparrals!',
    logo: null,
    domain: 'eanesisd.net',
  },
  {
    name: 'Austin Community College',
    slug: 'austin-cc',
    description: 'Austin Community College District is a public community college system serving the Greater Austin, Texas area.',
    logo: null,
    domain: 'austincc.edu',
  },
];

// Club seed data (migrated from clubDataExamples.json)
const clubsData = [
  {
    name: 'Chess Club',
    image: '/assets/chess.png',
    description: 'Sharpen your mind through strategy and competition. Whether you\'re a beginner learning openings or an advanced player preparing for tournaments, join us to master the game of kings.',
    category: 'ACADEMIC',
    meetingTime: 'Tuesdays 3:30 PM',
    meetingLocation: 'Room 204',
  },
  {
    name: 'Model UN',
    image: '/assets/modelUN.png',
    description: 'Represent nations, debate world issues, and craft resolutions in a simulated UN environment. Build public speaking, research, and leadership skills while learning global diplomacy.',
    category: 'ACADEMIC',
    meetingTime: 'Wednesdays 4:00 PM',
    meetingLocation: 'Library Conference Room',
  },
  {
    name: 'DECA',
    image: '/assets/deca.png',
    description: 'Explore marketing, finance, and entrepreneurship through hands-on projects and competitions. Gain leadership experience, network with peers, and compete at regional and state events.',
    category: 'ACADEMIC',
    meetingTime: 'Mondays 3:30 PM',
    meetingLocation: 'Room 115',
  },
  {
    name: 'CyberPatriots',
    image: '/assets/cyberpatriot.png',
    description: 'Learn cybersecurity by defending virtual systems from attacks. Work in teams to find vulnerabilities, secure networks, and compete nationally for scholarships and recognition.',
    category: 'TECHNOLOGY',
    meetingTime: 'Thursdays 3:30 PM',
    meetingLocation: 'Computer Lab 2',
  },
  {
    name: 'Gay-Straight Alliance',
    image: '/assets/GSA.png',
    description: 'A safe and inclusive space for LGBTQ+ students and allies to connect, support one another, and promote acceptance through open discussion, education, and community-building events.',
    category: 'COMMUNITY',
    meetingTime: 'Fridays 3:30 PM',
    meetingLocation: 'Room 312',
  },
  {
    name: 'Girls Who Code',
    image: '/assets/GirlsWhoCode.jpg',
    description: 'Empower girls through coding and community. Learn to program, design websites, and solve real-world problems in a collaborative environment that supports creativity and leadership.',
    category: 'TECHNOLOGY',
    meetingTime: 'Wednesdays 3:30 PM',
    meetingLocation: 'Computer Lab 1',
  },
  {
    name: 'Art History Club',
    image: '/assets/artHistoryClub.jpg',
    description: 'Discover how art shapes and reflects history. Explore famous artists and movements, discuss visual culture, and take museum trips to experience masterpieces up close.',
    category: 'ARTS',
    meetingTime: 'Tuesdays 4:00 PM',
    meetingLocation: 'Art Room',
  },
  {
    name: 'Photography Club',
    image: '/assets/photography.png',
    description: 'Capture life through your lens. Learn photography techniques, editing tools, and composition styles while building a creative portfolio through workshops and photo walks.',
    category: 'ARTS',
    meetingTime: 'Mondays 4:00 PM',
    meetingLocation: 'Room 210',
  },
  {
    name: 'Debate Club',
    image: '/assets/debateClub.png',
    description: 'Develop your voice through structured argumentation. Compete in tournaments, refine critical thinking, and master persuasive speaking while engaging with current issues.',
    category: 'ACADEMIC',
    meetingTime: 'Tuesdays 4:00 PM',
    meetingLocation: 'Room 305',
  },
  {
    name: 'Science Olympiad',
    image: '/assets/scienceOlympiad.png',
    description: 'Explore science through competition! Test your knowledge in biology, physics, chemistry, and engineering events while working collaboratively to win medals and trophies.',
    category: 'ACADEMIC',
    meetingTime: 'Mondays 4:00 PM',
    meetingLocation: 'Science Building Room 102',
  },
  {
    name: 'Drama Club',
    image: '/assets/drama.png',
    description: 'Take the stage! Learn acting, improv, and stagecraft while preparing for school productions. Gain confidence, creativity, and friendships both on and off the stage.',
    category: 'ARTS',
    meetingTime: 'Tuesdays & Thursdays 3:30 PM',
    meetingLocation: 'Auditorium',
  },
  {
    name: 'Coding Club',
    image: '/assets/codingClub.png',
    description: 'Learn programming languages like Python and JavaScript, build creative projects, and collaborate on coding challenges that bring your ideas to life.',
    category: 'TECHNOLOGY',
    meetingTime: 'Mondays 3:30 PM',
    meetingLocation: 'Computer Lab 1',
  },
];

// Westlake clubs
const westlakeClubs = [
  {
    name: 'Robotics Club',
    image: '/assets/robotics.png',
    description: 'Design, build, and program robots to compete in regional and national competitions. Learn engineering, programming, and teamwork skills.',
    category: 'TECHNOLOGY',
    meetingTime: 'Wednesdays 4:00 PM',
    meetingLocation: 'Engineering Lab',
  },
  {
    name: 'Environmental Club',
    image: '/assets/environmentalClub.png',
    description: 'Take action for our planet! Learn about sustainability, organize campus cleanups, start recycling initiatives, and work together to make our school more eco-friendly.',
    category: 'COMMUNITY',
    meetingTime: 'Fridays 3:30 PM',
    meetingLocation: 'Room 220',
  },
  {
    name: 'Math Club',
    image: '/assets/mathClub.png',
    description: 'Tackle challenging problems, puzzles, and competitions that push your logical thinking. From AMC prep to team contests, discover the beauty and creativity of mathematics.',
    category: 'ACADEMIC',
    meetingTime: 'Wednesdays 4:00 PM',
    meetingLocation: 'Room 108',
  },
];

// Test users configuration
const testUsers = [
  // Super Admin
  {
    email: 'superadmin@clubsnow.net',
    firstName: 'Super',
    lastName: 'Admin',
    password: 'Super123!',
    role: 'SUPER_ADMIN',
  },
  // LTHS Users
  {
    email: 'lths.admin@test.com',
    firstName: 'LTHS',
    lastName: 'Admin',
    password: 'Admin123!',
    role: 'INSTITUTION_ADMIN',
    institutionSlug: 'lake-travis-hs',
    institutionRole: 'ADMIN',
  },
  {
    email: 'lths.mod@test.com',
    firstName: 'LTHS',
    lastName: 'Moderator',
    password: 'Mod12345!',
    role: 'STUDENT',
    institutionSlug: 'lake-travis-hs',
    institutionRole: 'MODERATOR',
  },
  {
    email: 'chess.president@test.com',
    firstName: 'Chess',
    lastName: 'President',
    password: 'Pres1234!',
    role: 'CLUB_LEADER',
    institutionSlug: 'lake-travis-hs',
    institutionRole: 'MEMBER',
    clubName: 'Chess Club',
    clubRole: 'PRESIDENT',
  },
  {
    email: 'chess.officer@test.com',
    firstName: 'Chess',
    lastName: 'Officer',
    password: 'Officer1!',
    role: 'CLUB_LEADER',
    institutionSlug: 'lake-travis-hs',
    institutionRole: 'MEMBER',
    clubName: 'Chess Club',
    clubRole: 'OFFICER',
  },
  {
    email: 'student@test.com',
    firstName: 'Test',
    lastName: 'Student',
    password: 'Student1!',
    role: 'STUDENT',
    institutionSlug: 'lake-travis-hs',
    institutionRole: 'MEMBER',
  },
  {
    email: 'pending@test.com',
    firstName: 'Pending',
    lastName: 'User',
    password: 'Pending1!',
    role: 'STUDENT',
    institutionSlug: 'lake-travis-hs',
    institutionRole: 'MEMBER',
    institutionStatus: 'PENDING',
  },
  // WHS Users
  {
    email: 'whs.admin@test.com',
    firstName: 'WHS',
    lastName: 'Admin',
    password: 'Admin123!',
    role: 'INSTITUTION_ADMIN',
    institutionSlug: 'westlake-hs',
    institutionRole: 'ADMIN',
  },
  // Demo user with no institution
  {
    email: 'demo@clubsnow.net',
    firstName: 'Demo',
    lastName: 'User',
    password: 'Demo1234!',
    role: 'STUDENT',
  },
];

async function seed() {
  console.log('🌱 Starting database seed...');

  const dataSource = new DataSource({
    type: 'mysql',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    username: process.env.DB_USERNAME || 'root',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_DATABASE || 'clubsnow',
    entities: [join(__dirname, '..', '..', '**', '*.entity.{ts,js}')],
    synchronize: true,
    logging: false,
  });

  try {
    await dataSource.initialize();
    console.log('📦 Database connected');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await dataSource.query('SET FOREIGN_KEY_CHECKS = 0');
    
    // Get all tables and truncate them
    const tables = [
      'club_media',
      'club_members',
      'institution_members',
      'announcements',
      'messages',
      'events',
      'event_attendees_users',
      'chat_room_participants',
      'chat_rooms',
      'clubs',
      'institutions',
      'users',
    ];

    for (const table of tables) {
      try {
        await dataSource.query(`TRUNCATE TABLE ${table}`);
      } catch (e) {
        // Table might not exist yet
      }
    }
    await dataSource.query('SET FOREIGN_KEY_CHECKS = 1');

    // Create institutions
    console.log('🏫 Creating institutions...');
    const institutionIds: Record<string, string> = {};
    
    for (const institution of institutionsData) {
      const id = crypto.randomUUID();
      institutionIds[institution.slug] = id;
      await dataSource.query(
        `INSERT INTO institutions (id, name, slug, description, logo, domain, isActive, status, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, ?, true, 'APPROVED', NOW(), NOW())`,
        [id, institution.name, institution.slug, institution.description, institution.logo, institution.domain]
      );
    }
    console.log(`✅ Created ${institutionsData.length} institutions`);

    // Create users
    console.log('👤 Creating test users...');
    const userIds: Record<string, string> = {};
    
    for (const user of testUsers) {
      const id = crypto.randomUUID();
      userIds[user.email] = id;
      const passwordHash = await bcrypt.hash(user.password, 10);
      
      await dataSource.query(
        `INSERT INTO users (id, email, firstName, lastName, passwordHash, role, emailVerified, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, ?, true, NOW(), NOW())`,
        [id, user.email, user.firstName, user.lastName, passwordHash, user.role]
      );
    }
    console.log(`✅ Created ${testUsers.length} users`);

    // Add users to institutions
    console.log('🔗 Adding users to institutions...');
    for (const user of testUsers) {
      if (user.institutionSlug && institutionIds[user.institutionSlug]) {
        const status = user.institutionStatus || 'APPROVED';
        const approvedAt = status === 'APPROVED' ? 'NOW()' : 'NULL';
        
        await dataSource.query(
          `INSERT INTO institution_members (id, userId, institutionId, role, status, requestedAt, approvedAt)
           VALUES (UUID(), ?, ?, ?, ?, NOW(), ${approvedAt})`,
          [userIds[user.email], institutionIds[user.institutionSlug], user.institutionRole || 'MEMBER', status]
        );
      }
    }

    // Create LTHS institution owner
    const lthsOwnerId = crypto.randomUUID();
    const ownerPasswordHash = await bcrypt.hash('Owner123!', 10);
    await dataSource.query(
      `INSERT INTO users (id, email, firstName, lastName, passwordHash, role, emailVerified, createdAt, updatedAt)
       VALUES (?, 'lths.owner@test.com', 'LTHS', 'Owner', ?, 'INSTITUTION_ADMIN', true, NOW(), NOW())`,
      [lthsOwnerId, ownerPasswordHash]
    );
    userIds['lths.owner@test.com'] = lthsOwnerId;
    
    await dataSource.query(
      `INSERT INTO institution_members (id, userId, institutionId, role, status, requestedAt, approvedAt)
       VALUES (UUID(), ?, ?, 'OWNER', 'APPROVED', NOW(), NOW())`,
      [lthsOwnerId, institutionIds['lake-travis-hs']]
    );

    // Create WHS institution owner
    const whsOwnerId = crypto.randomUUID();
    await dataSource.query(
      `INSERT INTO users (id, email, firstName, lastName, passwordHash, role, emailVerified, createdAt, updatedAt)
       VALUES (?, 'whs.owner@test.com', 'WHS', 'Owner', ?, 'INSTITUTION_ADMIN', true, NOW(), NOW())`,
      [whsOwnerId, ownerPasswordHash]
    );
    userIds['whs.owner@test.com'] = whsOwnerId;
    
    await dataSource.query(
      `INSERT INTO institution_members (id, userId, institutionId, role, status, requestedAt, approvedAt)
       VALUES (UUID(), ?, ?, 'OWNER', 'APPROVED', NOW(), NOW())`,
      [whsOwnerId, institutionIds['westlake-hs']]
    );

    // Create clubs for LTHS
    console.log('🎭 Creating clubs for Lake Travis HS...');
    const clubIds: Record<string, string> = {};
    
    for (const club of clubsData) {
      const id = crypto.randomUUID();
      clubIds[club.name] = id;
      await dataSource.query(
        `INSERT INTO clubs (id, name, description, image, meetingTime, meetingLocation, category, institutionId, isActive, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, true, NOW(), NOW())`,
        [
          id,
          club.name,
          club.description,
          club.image,
          club.meetingTime,
          club.meetingLocation,
          club.category,
          institutionIds['lake-travis-hs'],
        ]
      );
    }
    console.log(`✅ Created ${clubsData.length} clubs for LTHS`);

    // Create clubs for Westlake HS
    console.log('🎭 Creating clubs for Westlake HS...');
    for (const club of westlakeClubs) {
      const id = crypto.randomUUID();
      clubIds[`WHS-${club.name}`] = id;
      await dataSource.query(
        `INSERT INTO clubs (id, name, description, image, meetingTime, meetingLocation, category, institutionId, isActive, createdAt, updatedAt)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, true, NOW(), NOW())`,
        [
          id,
          club.name,
          club.description,
          club.image,
          club.meetingTime,
          club.meetingLocation,
          club.category,
          institutionIds['westlake-hs'],
        ]
      );
    }
    console.log(`✅ Created ${westlakeClubs.length} clubs for WHS`);

    // Add club memberships based on test users
    console.log('👥 Setting up club memberships...');
    for (const user of testUsers) {
      if (user.clubName && clubIds[user.clubName]) {
        await dataSource.query(
          `INSERT INTO club_members (id, userId, clubId, role, status, requestedAt, approvedAt)
           VALUES (UUID(), ?, ?, ?, 'APPROVED', NOW(), NOW())`,
          [userIds[user.email], clubIds[user.clubName], user.clubRole || 'MEMBER']
        );
      }
    }

    // Add regular student to multiple clubs
    if (userIds['student@test.com']) {
      const studentClubs = ['Chess Club', 'Model UN', 'DECA', 'Coding Club'];
      for (const clubName of studentClubs) {
        if (clubIds[clubName]) {
          try {
            await dataSource.query(
              `INSERT INTO club_members (id, userId, clubId, role, status, requestedAt, approvedAt)
               VALUES (UUID(), ?, ?, 'MEMBER', 'APPROVED', NOW(), NOW())`,
              [userIds['student@test.com'], clubIds[clubName]]
            );
          } catch (e) {
            // Might already be added
          }
        }
      }
    }

    // Add some pending club membership requests
    if (userIds['pending@test.com'] && clubIds['Chess Club']) {
      await dataSource.query(
        `INSERT INTO club_members (id, userId, clubId, role, status, requestedAt)
         VALUES (UUID(), ?, ?, 'MEMBER', 'PENDING', NOW())`,
        [userIds['pending@test.com'], clubIds['Chess Club']]
      );
    }

    // Create sample announcements
    console.log('📢 Creating sample announcements...');
    const announcementClubs = ['Chess Club', 'Model UN', 'DECA'];
    for (const clubName of announcementClubs) {
      if (clubIds[clubName]) {
        await dataSource.query(
          `INSERT INTO announcements (id, title, content, pinned, authorId, clubId, createdAt, updatedAt)
           VALUES (UUID(), ?, ?, ?, ?, ?, NOW(), NOW())`,
          [
            `Welcome to ${clubName}!`,
            `We're excited to have you join ${clubName}. Check out our meeting schedule and upcoming events!`,
            clubName === 'Chess Club',
            userIds['chess.president@test.com'] || lthsOwnerId,
            clubIds[clubName],
          ]
        );
      }
    }

    // Create sample events
    console.log('📅 Creating sample events...');
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 7);
    
    if (clubIds['Chess Club']) {
      await dataSource.query(
        `INSERT INTO events (id, title, description, startDate, endDate, location, clubId, createdById, createdAt, updatedAt)
         VALUES (UUID(), 'Chess Tournament', 'Annual school chess tournament. All skill levels welcome!', ?, ?, 'Main Gymnasium', ?, ?, NOW(), NOW())`,
        [nextWeek, nextWeek, clubIds['Chess Club'], userIds['chess.president@test.com'] || lthsOwnerId]
      );
    }

    console.log('');
    console.log('🎉 Seed completed successfully!');
    console.log('');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log('                      TEST ACCOUNTS                              ');
    console.log('═══════════════════════════════════════════════════════════════');
    console.log('');
    console.log('🔐 SUPER ADMIN (Full system access):');
    console.log('   Email: superadmin@clubsnow.net');
    console.log('   Password: Super123!');
    console.log('');
    console.log('🏫 LAKE TRAVIS HIGH SCHOOL:');
    console.log('');
    console.log('   Institution Owner:');
    console.log('   Email: lths.owner@test.com');
    console.log('   Password: Owner123!');
    console.log('');
    console.log('   Institution Admin:');
    console.log('   Email: lths.admin@test.com');
    console.log('   Password: Admin123!');
    console.log('');
    console.log('   Institution Moderator:');
    console.log('   Email: lths.mod@test.com');
    console.log('   Password: Mod12345!');
    console.log('');
    console.log('   Chess Club President:');
    console.log('   Email: chess.president@test.com');
    console.log('   Password: Pres1234!');
    console.log('');
    console.log('   Chess Club Officer:');
    console.log('   Email: chess.officer@test.com');
    console.log('   Password: Officer1!');
    console.log('');
    console.log('   Regular Student (member of 4 clubs):');
    console.log('   Email: student@test.com');
    console.log('   Password: Student1!');
    console.log('');
    console.log('   Pending Approval User:');
    console.log('   Email: pending@test.com');
    console.log('   Password: Pending1!');
    console.log('');
    console.log('🏫 WESTLAKE HIGH SCHOOL:');
    console.log('');
    console.log('   Institution Owner:');
    console.log('   Email: whs.owner@test.com');
    console.log('   Password: Owner123!');
    console.log('');
    console.log('   Institution Admin:');
    console.log('   Email: whs.admin@test.com');
    console.log('   Password: Admin123!');
    console.log('');
    console.log('👤 NO INSTITUTION:');
    console.log('   Demo User (can browse and request to join):');
    console.log('   Email: demo@clubsnow.net');
    console.log('   Password: Demo1234!');
    console.log('');
    console.log('═══════════════════════════════════════════════════════════════');

  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  } finally {
    await dataSource.destroy();
  }
}

seed();
