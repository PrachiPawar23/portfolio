import { ProjectMediaItem } from '../data/portfolio';

const DB_NAME = 'prachi_portfolio_media_v1';
const STORE_NAME = 'media_items';
const DB_VERSION = 1;

interface StoredMediaRecord {
  id: string;
  projectId: string;
  type: 'image' | 'video' | 'embed';
  title: string;
  caption?: string;
  blob?: Blob;
  embedUrl?: string;
  createdAt: number;
}

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        store.createIndex('projectId', 'projectId', { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function loadAllMedia(): Promise<ProjectMediaItem[]> {
  try {
    const db = await openMediaDb();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const records = (req.result as StoredMediaRecord[]) ?? [];
        const items: ProjectMediaItem[] = records
          .sort((a, b) => a.createdAt - b.createdAt)
          .map((rec) => ({
            id: rec.id,
            projectId: rec.projectId,
            type: rec.type,
            title: rec.title,
            caption: rec.caption,
            src: rec.blob ? URL.createObjectURL(rec.blob) : rec.embedUrl || '',
            isLocalUpload: Boolean(rec.blob),
            createdAt: rec.createdAt,
          }))
          .filter((item) => Boolean(item.src));
        resolve(items);
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function saveUploadedMedia(
  projectId: string,
  file: File,
  title?: string,
  caption?: string
): Promise<ProjectMediaItem> {
  const isVideo = file.type.startsWith('video/');
  const id = `media_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const record: StoredMediaRecord = {
    id,
    projectId,
    type: isVideo ? 'video' : 'image',
    title: title?.trim() || file.name.replace(/\.[^.]+$/, ''),
    caption: caption?.trim() || '',
    blob: file,
    createdAt: Date.now(),
  };

  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Graceful in-memory fallback if IndexedDB is unavailable
  }

  return {
    id: record.id,
    projectId: record.projectId,
    type: record.type,
    title: record.title,
    caption: record.caption,
    src: URL.createObjectURL(file),
    isLocalUpload: true,
    createdAt: record.createdAt,
  };
}

export function normalizeEmbedUrl(rawUrl: string): { type: 'video' | 'embed'; url: string } {
  const trimmed = rawUrl.trim();
  // Direct video URL
  if (/\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: 'video', url: trimmed };
  }
  // YouTube watch / short links
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) {
    return { type: 'embed', url: `https://www.youtube.com/embed/${ytMatch[1]}` };
  }
  // Vimeo links
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return { type: 'embed', url: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
  }
  return { type: 'embed', url: trimmed };
}

export async function saveExternalMedia(
  projectId: string,
  rawUrl: string,
  title: string,
  caption?: string
): Promise<ProjectMediaItem> {
  const { type, url } = normalizeEmbedUrl(rawUrl);
  const id = `embed_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const record: StoredMediaRecord = {
    id,
    projectId,
    type,
    title: title.trim() || 'Project Demo',
    caption: caption?.trim() || '',
    embedUrl: url,
    createdAt: Date.now(),
  };

  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Graceful fallback
  }

  return {
    id: record.id,
    projectId: record.projectId,
    type: record.type,
    title: record.title,
    caption: record.caption,
    src: url,
    isLocalUpload: false,
    createdAt: record.createdAt,
  };
}

export async function deleteMediaItem(id: string): Promise<void> {
  try {
    const db = await openMediaDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Ignore deletion errors gracefully
  }
}
