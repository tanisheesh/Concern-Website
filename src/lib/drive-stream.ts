import { Readable } from 'stream';

// Readable.toWeb pauses the Drive download when the visitor is slow and destroys
// it when the visitor leaves.
export function toWebStream(data: unknown): ReadableStream<Uint8Array> {
  return Readable.toWeb(data as Readable) as ReadableStream<Uint8Array>;
}

export function driveErrorStatus(error: unknown): number {
  return (error as { code?: unknown; status?: unknown })?.status === 404 ? 404 : 500;
}
