import { drive, withTimeout } from '@/lib/google-auth';
import { slugToTitle } from '@/lib/albums';

export type MediaItem = { id: string; name: string; url: string; isVideo: boolean; mimeType: string };

const MAIN_FOLDER_ID = process.env.GOOGLE_DRIVE_FOLDER_ID!;

const FOLDER_CACHE_TTL = 60 * 60 * 1000; // 1 hour
const folderIdCache = new Map<string, { id: string; expiresAt: number }>();

const escapeQuery = (value: string) => value.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

// Returns null when the folder does not exist. Drive failures throw, so that
// they are not mistaken for an empty album.
async function getFolderId(folderName: string, parentId: string): Promise<string | null> {
  const key = `${parentId}/${folderName}`;
  const cached = folderIdCache.get(key);
  if (cached && Date.now() < cached.expiresAt) return cached.id;

  const res = await withTimeout(drive.files.list({
    q: `'${parentId}' in parents and mimeType='application/vnd.google-apps.folder' and name='${escapeQuery(folderName)}' and trashed=false`,
    fields: 'files(id)',
    pageSize: 1,
  }));
  const id = res.data.files?.[0]?.id;
  if (!id) return null;

  folderIdCache.set(key, { id, expiresAt: Date.now() + FOLDER_CACHE_TTL });
  return id;
}

async function getFolderIdByPath(path: string[]): Promise<string | null> {
  let currentId = MAIN_FOLDER_ID;
  for (const folderName of path) {
    const id = await getFolderId(folderName, currentId);
    if (!id) return null;
    currentId = id;
  }
  return currentId;
}

export async function findAlbumFolderId(albumSlug: string, subTitle?: string): Promise<string | null> {
  const paths = albumSlug === 'video-clips'
    ? [['Gallery', 'Programmes and Events', 'Videos']]
    : ['Programmes and Events', 'By Year'].map(parent => ['Gallery', parent, slugToTitle(albumSlug)]);

  for (const path of paths) {
    const id = await getFolderIdByPath(subTitle ? [...path, subTitle] : path);
    if (id) return id;
  }
  return null;
}

export async function listMedia(folderId: string): Promise<MediaItem[]> {
  const media: MediaItem[] = [];
  let pageToken: string | undefined;

  do {
    const res = await withTimeout(drive.files.list({
      q: `'${folderId}' in parents and (mimeType contains 'image/' or mimeType contains 'video/') and trashed=false`,
      fields: 'nextPageToken, files(id, name, mimeType)',
      orderBy: 'name_natural',
      pageSize: 1000,
      pageToken,
    }));

    for (const file of res.data.files ?? []) {
      const isVideo = file.mimeType?.startsWith('video/') ?? false;
      media.push({
        id: file.id!,
        name: file.name!,
        mimeType: file.mimeType!,
        isVideo,
        url: isVideo ? `/api/video/${file.id}` : `/api/image/${file.id}`,
      });
    }

    pageToken = res.data.nextPageToken ?? undefined;
  } while (pageToken);

  return media;
}
