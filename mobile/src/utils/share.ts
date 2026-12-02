import { Platform, Share } from 'react-native';

export type ShareOutcome = 'shared' | 'copied' | 'dismissed' | 'unavailable';

type Clipboard = { writeText?: (text: string) => Promise<void> };

/**
 * Cross-platform text share: native share sheet on iOS/Android, clipboard on
 * web (react-native-web ships no Share implementation).
 */
export async function shareText(message: string): Promise<ShareOutcome> {
  if (Platform.OS === 'web') {
    const clipboard = (
      globalThis as unknown as { navigator?: { clipboard?: Clipboard } }
    ).navigator?.clipboard;
    if (!clipboard?.writeText) return 'unavailable';
    await clipboard.writeText(message);
    return 'copied';
  }

  const result = await Share.share({ message });
  return result.action === Share.sharedAction ? 'shared' : 'dismissed';
}
