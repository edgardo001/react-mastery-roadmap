import { openDB } from 'idb';

const DB_NAME = 'notes-db';
const DB_VERSION = 1;
const STORE_NAME = 'notes';

let dbPromise;

function getDb() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const store = db.createObjectStore(STORE_NAME, {
            keyPath: 'id',
            autoIncrement: true,
          });
          store.createIndex('updatedAt', 'updatedAt');
          store.createIndex('synced', 'synced');
        }
      },
    });
  }
  return dbPromise;
}

export async function addNote(note) {
  const db = await getDb();
  const now = new Date().toISOString();
  return db.add(STORE_NAME, {
    title: note.title || '',
    content: note.content || '',
    createdAt: now,
    updatedAt: now,
    synced: false,
  });
}

export async function getNote(id) {
  const db = await getDb();
  return db.get(STORE_NAME, id);
}

export async function getAllNotes() {
  const db = await getDb();
  const notes = await db.getAll(STORE_NAME);
  notes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  return notes;
}

export async function updateNote(id, updates) {
  const db = await getDb();
  const existing = await db.get(STORE_NAME, id);
  if (!existing) return;
  const updated = {
    ...existing,
    ...updates,
    updatedAt: new Date().toISOString(),
    synced: false,
  };
  await db.put(STORE_NAME, updated);
  return updated;
}

export async function deleteNote(id) {
  const db = await getDb();
  return db.delete(STORE_NAME, id);
}

export async function getUnsyncedNotes() {
  const db = await getDb();
  const index = db.transaction(STORE_NAME, 'readonly').store.index('synced');
  return index.getAll(false);
}

export async function markAsSynced(id) {
  const db = await getDb();
  const note = await db.get(STORE_NAME, id);
  if (note) {
    note.synced = true;
    await db.put(STORE_NAME, note);
  }
}
