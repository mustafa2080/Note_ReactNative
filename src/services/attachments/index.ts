/**
 * Attachment Service
 * Pick PDF / Word / TXT files, copy to permanent storage, open via Share sheet.
 */

import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { Alert } from 'react-native';
import { NoteAttachment } from '../../types';
import { generateId } from '../../utils';

const ATTACHMENTS_DIR = `${FileSystem.documentDirectory}attachments/`;

const ensureDir = async () => {
  const info = await FileSystem.getInfoAsync(ATTACHMENTS_DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(ATTACHMENTS_DIR, { intermediates: true });
  }
};

export const pickAttachment = async (): Promise<NoteAttachment | null> => {
  try {
    const result = await DocumentPicker.getDocumentAsync({
      type: ['*/*'],
      copyToCacheDirectory: true,
      multiple: false,
    });

    if (result.canceled || !result.assets?.length) return null;

    const asset = result.assets[0];
    await ensureDir();

    const ext = asset.name.includes('.') ? asset.name.split('.').pop() : 'bin';
    const destName = `${generateId()}.${ext}`;
    const destUri = `${ATTACHMENTS_DIR}${destName}`;

    await FileSystem.copyAsync({ from: asset.uri, to: destUri });

    return {
      id: generateId(),
      name: asset.name,
      uri: destUri,
      mimeType: asset.mimeType ?? 'application/octet-stream',
      size: asset.size ?? 0,
      addedAt: new Date().toISOString(),
    };
  } catch (err) {
    Alert.alert('Error', 'Could not pick file. Please try again.');
    return null;
  }
};

export const openAttachment = async (attachment: NoteAttachment): Promise<void> => {
  try {
    const info = await FileSystem.getInfoAsync(attachment.uri);
    if (!info.exists) {
      Alert.alert('File not found', 'This file may have been moved or deleted.');
      return;
    }
    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(attachment.uri, {
        mimeType: attachment.mimeType,
        dialogTitle: attachment.name,
      });
    } else {
      Alert.alert('Cannot open', 'Sharing is not available on this device.');
    }
  } catch {
    Alert.alert('Error', 'Could not open the file.');
  }
};

export const deleteAttachmentFile = async (uri: string): Promise<void> => {
  try {
    const info = await FileSystem.getInfoAsync(uri);
    if (info.exists) await FileSystem.deleteAsync(uri, { idempotent: true });
  } catch {}
};

export const getAttachmentIcon = (mimeType: string): string => {
  if (mimeType === 'application/pdf') return 'document-text';
  if (mimeType.includes('word') || mimeType.includes('wordprocessing')) return 'document';
  if (mimeType.startsWith('text/')) return 'code-slash';
  if (mimeType.startsWith('image/')) return 'image';
  return 'attach';
};

export const getAttachmentColor = (mimeType: string): string => {
  if (mimeType === 'application/pdf') return '#EF4444';
  if (mimeType.includes('word') || mimeType.includes('wordprocessing')) return '#2563EB';
  if (mimeType.startsWith('text/')) return '#16A34A';
  return '#8B5CF6';
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};
