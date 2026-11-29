require('dotenv').config();
const readline = require('readline');
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const connectDB = require('../config/db');

function parseArgs() {
  const args = {};
  for (const arg of process.argv.slice(2)) {
    if (arg.startsWith('--')) {
      const [key, ...rest] = arg.slice(2).split('=');
      args[key] = rest.join('=');
    }
  }
  return args;
}

function promptQuestion(rl, question) {
  return new Promise((resolve) => rl.question(question, (ans) => resolve(ans.trim())));
}

async function seedAdmin() {
  await connectDB();
  const args = parseArgs();

  let name = args.name || process.env.INITIAL_ADMIN_NAME || '';
  let email = args.email || process.env.INITIAL_ADMIN_EMAIL || '';
  let password = args.password || process.env.INITIAL_ADMIN_PASSWORD || '';

  if (!email || !password) {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    if (!name) name = (await promptQuestion(rl, 'Owner Name (default: Owner): ')) || 'Owner';
    if (!email) email = await promptQuestion(rl, 'Owner Email: ');
    if (!password) password = await promptQuestion(rl, 'Owner Password (min 8 chars): ');
    rl.close();
  }

  if (!name) name = 'Owner';

  if (!email || !password || password.length < 8) {
    console.error('[Seed Admin] Valid email and password (minimum 8 characters) are required.');
    await mongoose.disconnect();
    process.exit(1);
  }

  const existing = await Admin.findOne({ email: email.toLowerCase() });
  if (existing) {
    existing.name = name;
    existing.password = password;
    existing.isActive = true;
    await existing.save();
    console.log(`[Seed Admin] Updated owner administrator account for ${existing.email}`);
  } else {
    await Admin.create({
      name,
      email: email.toLowerCase(),
      password,
      role: 'owner',
      isActive: true,
    });
    console.log(`[Seed Admin] Created owner administrator account for ${email.toLowerCase()}`);
  }

  await mongoose.disconnect();
  process.exit(0);
}

seedAdmin().catch(async (err) => {
  console.error('[Seed Admin] Error:', err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
