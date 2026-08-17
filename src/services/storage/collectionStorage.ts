import {isStringArray, readJson, writeJson} from './typedStorage';

const COLLECTION_KEY = 'veralora-stories:reading-shelf';

export function readCollectionIds(): Promise<string[]> {
  return readJson(COLLECTION_KEY, [], isStringArray);
}

export function writeCollectionIds(ids: string[]): Promise<void> {
  return writeJson(COLLECTION_KEY, ids);
}
