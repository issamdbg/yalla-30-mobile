import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { cities } from '../src/data/cities.ts';
import { stadiums } from '../src/data/stadiums.ts';
import { teams } from '../src/data/teams.ts';
import { matches } from '../src/data/matches.ts';
import { tourism } from '../src/data/tourism.ts';
import { news } from '../src/data/news.ts';
import { groups } from '../src/data/groups.ts';


const envPath = resolve(process.cwd(), '.env');
const envContent = readFileSync(envPath, 'utf-8');
const env: Record<string, string> = {};

envContent.split('\n').forEach(line => {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('//')) return;
  const eqIdx = trimmed.indexOf('=');
  if (eqIdx === -1) return;
  const key = trimmed.substring(0, eqIdx).trim();
  const val = trimmed.substring(eqIdx + 1).trim().replace(/^\"|\"$/g, '');
  env[key] = val;
});

const serviceAccount = {
  type: env.FIREBASE_TYPE,
  project_id: env.FIREBASE_PROJECT_ID,
  private_key_id: env.FIREBASE_PRIVATE_KEY_ID,
  private_key: env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  client_email: env.FIREBASE_CLIENT_EMAIL,
  client_id: env.FIREBASE_CLIENT_ID,
  auth_uri: env.FIREBASE_AUTH_URI,
  token_uri: env.FIREBASE_TOKEN_URI,
  auth_provider_x509_cert_url: env.FIREBASE_AUTH_PROVIDER_CERT_URL,
  client_x509_cert_url: env.FIREBASE_CLIENT_CERT_URL,
  universe_domain: env.FIREBASE_UNIVERSE_DOMAIN,
};

initializeApp({ credential: cert(serviceAccount as any) });

const db = getFirestore();

async function migrate() {
  console.log('starting migration...');

  const collections = [
    { name: 'cities', data: cities },
    { name: 'stadiums', data: stadiums },
    { name: 'teams', data: teams },
    { name: 'matches', data: matches },
    { name: 'tourism', data: tourism },
    { name: 'news', data: news },
    { name: 'groups', data: groups },
  ];

  for (const col of collections) {
    console.log(`migrating ${col.name}...`);
    const batch = db.batch();

    for (const doc of col.data as any[]) {
      const ref = db.collection(col.name).doc(doc.id);
      batch.set(ref, doc);
    }

    await batch.commit();
    console.log(`done: ${col.name}`);
  }
}

migrate()
  .then(() => {
    console.log('migration finished');
    process.exit(0);
  })
  .catch(err => {
    console.error('migration failed:', err);
    process.exit(1);
  });
