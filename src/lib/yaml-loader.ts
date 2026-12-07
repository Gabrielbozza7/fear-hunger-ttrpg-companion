import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import type { Loader, LoaderContext } from 'astro/loaders';
import { parse } from 'yaml';

/**
 * Loads a YAML data file (a list of entries with an `id`, or a map of id -> entry) into a collection.
 *
 * Unlike Astro's built-in file loader, a mistake in the file STOPS the build with a clear
 * message, so a typo can never publish an empty or half-empty page:
 *   - YAML syntax errors (bad indentation, a missing space after a colon, ...) name the line;
 *   - two entries with the same id are reported instead of one silently disappearing.
 *
 * Each entry also gets a `position` field (0, 1, 2, ...) so pages can keep the file's order.
 */
export function yamlFile(fileName: string): Loader {
  async function sync(filePath: string, { store, parseData }: LoaderContext) {
    const text = await readFile(filePath, 'utf-8');

    let data: unknown;
    try {
      data = parse(text);
    } catch (err) {
      throw new Error(`${fileName} could not be read. ${(err as Error).message}`);
    }

    const rows: [string, Record<string, unknown>][] = [];
    if (Array.isArray(data)) {
      data.forEach((entry, i) => {
        const id = (entry as Record<string, unknown> | null)?.id;
        if (typeof id !== 'string' || !id.trim()) {
          throw new Error(`${fileName}: entry number ${i + 1} has no "id:" line.`);
        }
        rows.push([id, entry as Record<string, unknown>]);
      });
    } else if (data && typeof data === 'object') {
      for (const [id, entry] of Object.entries(data)) rows.push([id, entry as Record<string, unknown>]);
    } else {
      throw new Error(`${fileName} is empty or not in the expected format.`);
    }

    const seen = new Set<string>();
    for (const [id] of rows) {
      if (seen.has(id)) throw new Error(`${fileName}: two entries use the same id "${id}". Every id must be different.`);
      seen.add(id);
    }

    store.clear();
    for (const [position, [id, entry]] of rows.entries()) {
      const { id: _ignored, ...rest } = entry;
      const parsed = await parseData({ id, data: { ...rest, position } });
      store.set({ id, data: parsed });
    }
  }

  return {
    name: 'yaml-file-loader',
    load: async (context) => {
      const filePath = fileURLToPath(new URL(fileName, context.config.root));
      await sync(filePath, context);
      context.watcher?.add(filePath);
      context.watcher?.on('change', async (changed) => {
        if (changed === filePath) {
          try {
            await sync(filePath, context);
            context.logger.info(`Reloaded ${fileName}`);
          } catch (err) {
            context.logger.error((err as Error).message);
          }
        }
      });
    },
  };
}
