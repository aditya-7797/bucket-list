import { v4 as uuidv4 } from 'uuid';

export interface SubPoint {
  id: string;
  name: string;
  completed: boolean;
}

export interface MainPlan {
  id: string;
  name: string;
  subPoints: SubPoint[];
}

export interface BucketData {
  mainPlans: MainPlan[];
}

const DB_NAME = 'BucketListDB';
const STORE_NAME = 'bucketList';
const DB_VERSION = 1;

let db: IDBDatabase | null = null;

const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (db) {
      resolve(db);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = (event.target as IDBOpenDBRequest).result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
};

export const saveData = async (data: BucketData): Promise<void> => {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.put({ id: 'bucketData', ...data });

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve();
  });
};

export const loadData = async (): Promise<BucketData> => {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.get('bucketData');

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const result = request.result;
      if (result) {
        resolve({
          mainPlans: result.mainPlans || [],
        });
      } else {
        resolve({ mainPlans: [] });
      }
    };
  });
};

export const exportData = (data: BucketData): string => {
  return JSON.stringify(data, null, 2);
};

export const importData = (jsonString: string): BucketData => {
  return JSON.parse(jsonString);
};

export const createMainPlan = (name: string): MainPlan => {
  return {
    id: uuidv4(),
    name,
    subPoints: [],
  };
};

export const createSubPoint = (name: string): SubPoint => {
  return {
    id: uuidv4(),
    name,
    completed: false,
  };
};
