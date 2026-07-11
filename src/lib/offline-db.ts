// IndexedDB 离线数据存储层
// 用于在断网时存储房态、预订、宾客、营收等核心数据

const DB_NAME = 'xi-que-aipms-offline';
const DB_VERSION = 1;

// Store 名称
export const STORES = {
  ROOMS: 'rooms',
  RESERVATIONS: 'reservations',
  GUESTS: 'guests',
  REVENUE: 'revenue',
  OPERATIONS: 'operations', // 离线操作队列
  SETTINGS: 'settings',
} as const;

let dbInstance: IDBDatabase | null = null;

// 打开数据库
export function openDB(): Promise<IDBDatabase> {
  if (dbInstance) return Promise.resolve(dbInstance);

  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // 房间数据
      if (!db.objectStoreNames.contains(STORES.ROOMS)) {
        const roomStore = db.createObjectStore(STORES.ROOMS, { keyPath: 'id' });
        roomStore.createIndex('floor', 'floor', { unique: false });
        roomStore.createIndex('status', 'status', { unique: false });
      }

      // 预订数据
      if (!db.objectStoreNames.contains(STORES.RESERVATIONS)) {
        const resStore = db.createObjectStore(STORES.RESERVATIONS, { keyPath: 'id' });
        resStore.createIndex('status', 'status', { unique: false });
        resStore.createIndex('checkInDate', 'checkInDate', { unique: false });
      }

      // 宾客数据
      if (!db.objectStoreNames.contains(STORES.GUESTS)) {
        const guestStore = db.createObjectStore(STORES.GUESTS, { keyPath: 'id' });
        guestStore.createIndex('phone', 'phone', { unique: false });
        guestStore.createIndex('name', 'name', { unique: false });
      }

      // 营收数据
      if (!db.objectStoreNames.contains(STORES.REVENUE)) {
        db.createObjectStore(STORES.REVENUE, { keyPath: 'id' });
      }

      // 离线操作队列
      if (!db.objectStoreNames.contains(STORES.OPERATIONS)) {
        const opStore = db.createObjectStore(STORES.OPERATIONS, { keyPath: 'id' });
        opStore.createIndex('timestamp', 'timestamp', { unique: false });
        opStore.createIndex('synced', 'synced', { unique: false });
      }

      // 设置
      if (!db.objectStoreNames.contains(STORES.SETTINGS)) {
        db.createObjectStore(STORES.SETTINGS, { keyPath: 'key' });
      }
    };

    request.onsuccess = (event) => {
      dbInstance = (event.target as IDBOpenDBRequest).result;
      resolve(dbInstance);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
}

// 通用 CRUD 操作
export async function dbGet<T>(storeName: string, key: string): Promise<T | null> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const request = store.get(key);
    request.onsuccess = () => resolve(request.result || null);
    request.onerror = () => reject(request.error);
  });
}

export async function dbGetAll<T>(storeName: string): Promise<T[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const request = store.getAll();
    request.onsuccess = () => resolve(request.result || []);
    request.onerror = () => reject(request.error);
  });
}

export async function dbPut<T>(storeName: string, data: T): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    store.put(data);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function dbPutBatch<T>(storeName: string, items: T[]): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    items.forEach((item) => store.put(item));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function dbDelete(storeName: string, key: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    store.delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function dbClear(storeName: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    store.clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// 离线操作队列
export interface OfflineOperation {
  id: string;
  type: 'create' | 'update' | 'delete';
  store: string;
  data: Record<string, unknown>;
  timestamp: number;
  synced: boolean;
}

export async function addOfflineOperation(op: Omit<OfflineOperation, 'id' | 'timestamp' | 'synced'>): Promise<string> {
  const id = `op_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const operation: OfflineOperation = {
    ...op,
    id,
    timestamp: Date.now(),
    synced: false,
  };
  await dbPut(STORES.OPERATIONS, operation);
  return id;
}

export async function getPendingOperations(): Promise<OfflineOperation[]> {
  const all = await dbGetAll<OfflineOperation>(STORES.OPERATIONS);
  return all.filter((op) => !op.synced);
}

export async function markOperationSynced(id: string): Promise<void> {
  const op = await dbGet<OfflineOperation>(STORES.OPERATIONS, id);
  if (op) {
    op.synced = true;
    await dbPut(STORES.OPERATIONS, op);
  }
}

export async function getPendingCount(): Promise<number> {
  const pending = await getPendingOperations();
  return pending.length;
}

// 缓存数据到本地
export async function cacheDataFromServer(data: {
  rooms?: Array<Record<string, unknown>>;
  reservations?: Array<Record<string, unknown>>;
  guests?: Array<Record<string, unknown>>;
}): Promise<void> {
  const promises: Promise<void>[] = [];
  if (data.rooms) promises.push(dbPutBatch(STORES.ROOMS, data.rooms));
  if (data.reservations) promises.push(dbPutBatch(STORES.RESERVATIONS, data.reservations));
  if (data.guests) promises.push(dbPutBatch(STORES.GUESTS, data.guests));
  await Promise.all(promises);
}

// 获取本地缓存的数据
export async function getLocalData() {
  const [rooms, reservations, guests] = await Promise.all([
    dbGetAll(STORES.ROOMS),
    dbGetAll(STORES.RESERVATIONS),
    dbGetAll(STORES.GUESTS),
  ]);
  return { rooms, reservations, guests };
}
