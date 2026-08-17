import AsyncStorage from '@react-native-async-storage/async-storage';
import {StorageError} from './typedStorage';

const INTRO_KEY = 'veralora-stories:intro-done';

export async function hasCompletedIntro(): Promise<boolean> {
  try {
    const storedValue = await AsyncStorage.getItem(INTRO_KEY);
    return storedValue === 'yes' || storedValue === 'true';
  } catch (cause) {
    throw new StorageError('Unable to restore intro state', INTRO_KEY, cause);
  }
}

export async function markIntroCompleted(): Promise<void> {
  try {
    await AsyncStorage.setItem(INTRO_KEY, 'yes');
  } catch (cause) {
    throw new StorageError('Unable to save intro state', INTRO_KEY, cause);
  }
}
