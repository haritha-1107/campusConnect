import dotenv from 'dotenv';
import { connectDB } from '../config/db.js';
import User from '../models/user.model.js';
import Event from '../models/event.model.js';
import Announcement from '../models/announcement.model.js';
import Registration from '../models/registration.model.js';
import Club from '../models/club.model.js';
import ClubMembership from '../models/clubMembership.model.js';
import Circular from '../models/circular.model.js';
import ForumPost from '../models/forumPost.model.js';
import bcrypt from 'bcrypt';
import fs from 'fs';
import path from 'path';

dotenv.config();

const dataPath = path.resolve('src/seed.sample.json');

async function run() {
  await connectDB();
  const raw = fs.readFileSync(dataPath, 'utf-8');
  const seed = JSON.parse(raw);

  console.log('Clearing existing data...');
  await Promise.all([
    Registration.deleteMany({}),
    Event.deleteMany({}),
    Announcement.deleteMany({}),
    Circular.deleteMany({}),
    ClubMembership.deleteMany({}),
    Club.deleteMany({}),
    ForumPost.deleteMany({}),
    User.deleteMany({}),
  ]);

  console.log('Creating users...');
  const usersPayload = await Promise.all(
    seed.users.map(async (u) => {
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(u.password, salt);
      return { ...u, password: hash };
    })
  );
  const users = await User.insertMany(usersPayload);
  const admin = users.find(u => u.role === 'admin') || users[0];
  const faculty = users.find(u => u.role === 'faculty') || users[1] || users[0];

  console.log('Creating events...');
  const events = await Event.insertMany(
    seed.events.map(e => ({ ...e, createdBy: faculty._id }))
  );

  console.log('Creating announcements...');
  await Announcement.insertMany(
    seed.announcements.map(a => ({ ...a, postedBy: admin._id }))
  );

  console.log('Creating clubs and memberships...');
  const clubs = await Club.insertMany([
    { name: 'Coding Club', description: 'Algorithms, contests, and projects', facultyIncharge: faculty._id },
    { name: 'Robotics Club', description: 'Robotics and automation', facultyIncharge: faculty._id },
  ]);
  await ClubMembership.insertMany([
    { club: clubs[0]._id, student: users.find(u=>u.role==='student')._id },
  ]);

  console.log('Creating circulars...');
  await Circular.insertMany([
    { title: 'Exam Timetable Released', description: 'Download from ERP.', department: 'ALL', postedBy: admin._id },
  ]);

  console.log('Creating forum posts...');
  await ForumPost.insertMany([
    { title: 'Volunteers for Tech Fest?', body: 'Looking for 10 volunteers', user: faculty._id },
  ]);

  console.log(`Seed completed: users=${users.length}, events=${events.length}, announcements=${seed.announcements.length}`);
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
