import * as FileSystem from 'expo-file-system/legacy';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Image, Pressable, SafeAreaView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';

type PhotoItem = {
  name: string;
  uri: string;
};

export default function PhotosScreen() {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const loadPhotos = useCallback(async () => {
    if (!FileSystem.documentDirectory) {
      setPhotos([]);
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError('');
      const directory = `${FileSystem.documentDirectory}photos/`;
      const files = await FileSystem.readDirectoryAsync(directory);
      setPhotos(
        files
          .filter((fileName) => /\.(jpg|jpeg|png)$/i.test(fileName))
          .sort()
          .reverse()
          .map((fileName) => ({ name: fileName, uri: `${directory}${fileName}` })),
      );
    } catch {
      setPhotos([]);
      setError('No saved photos were found yet. Take a photo to create one.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadPhotos();
    }, [loadPhotos]),
  );

  async function deletePhoto(photo: PhotoItem) {
    await FileSystem.deleteAsync(photo.uri, { idempotent: true });
    setPhotos((current) => current.filter((item) => item.uri !== photo.uri));
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <ThemedText type="linkPrimary">Back</ThemedText>
          </Pressable>
          <ThemedText type="smallBold" style={styles.eyebrow}>MY PHOTOS</ThemedText>
          <Pressable onPress={loadPhotos}>
            <ThemedText type="linkPrimary">Refresh</ThemedText>
          </Pressable>
        </View>

        <View style={styles.heading}>
          <ThemedText type="title">Photo folder</ThemedText>
          <ThemedText themeColor="textSecondary">
            Photos captured in the app are stored here.
          </ThemedText>
        </View>

        <View style={styles.summary}>
          <ThemedText type="smallBold">Saved photos</ThemedText>
          <ThemedText style={styles.count}>{photos.length}</ThemedText>
          <ThemedText themeColor="textSecondary" type="small">
            Private to this app on the device
          </ThemedText>
        </View>

        {isLoading ? (
          <ThemedText themeColor="textSecondary" style={styles.message}>Loading photos...</ThemedText>
        ) : error ? (
          <View style={styles.emptyState}>
            <ThemedText type="subtitle" style={styles.emptyTitle}>No photos yet</ThemedText>
            <ThemedText themeColor="textSecondary" style={styles.message}>{error}</ThemedText>
            <Pressable onPress={() => router.push('/camera' as never)} style={styles.primaryButton}>
              <ThemedText style={styles.primaryButtonText}>Open camera</ThemedText>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={photos}
            keyExtractor={(item) => item.uri}
            numColumns={2}
            columnWrapperStyle={styles.photoRow}
            contentContainerStyle={styles.photoList}
            renderItem={({ item }) => (
              <View style={styles.photoCard}>
                <Image source={{ uri: item.uri }} style={styles.photo} />
                <ThemedText type="small" numberOfLines={1} style={styles.fileName}>{item.name}</ThemedText>
                <Pressable onPress={() => deletePhoto(item)}>
                  <ThemedText style={styles.deleteText}>Delete</ThemedText>
                </Pressable>
              </View>
            )}
          />
        )}

        <Pressable onPress={() => router.push('/camera' as never)} style={styles.primaryButton}>
          <ThemedText style={styles.primaryButtonText}>Take another photo</ThemedText>
        </Pressable>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f1ea' },
  safeArea: { flex: 1, width: '100%', maxWidth: 760, alignSelf: 'center', padding: Spacing.four },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { color: '#b4512c', letterSpacing: 1.5 },
  heading: { gap: Spacing.two, marginTop: Spacing.five, marginBottom: Spacing.three },
  summary: { backgroundColor: '#fffdf8', borderWidth: 1, borderColor: '#e5dfd2', borderRadius: 12, padding: Spacing.three, gap: Spacing.one, marginBottom: Spacing.three },
  count: { color: '#28734a', fontSize: 32, fontWeight: '700' },
  photoList: { gap: Spacing.two, paddingBottom: Spacing.three },
  photoRow: { gap: Spacing.two },
  photoCard: { flex: 1, backgroundColor: '#fffdf8', borderWidth: 1, borderColor: '#e5dfd2', borderRadius: 12, padding: Spacing.two, gap: Spacing.one },
  photo: { width: '100%', aspectRatio: 1, borderRadius: 8, backgroundColor: '#e8e0d5' },
  fileName: { color: '#60646c' },
  deleteText: { color: '#b3261e', fontWeight: '700' },
  emptyState: { alignItems: 'center', backgroundColor: '#fffdf8', borderWidth: 1, borderColor: '#e5dfd2', borderRadius: 12, padding: Spacing.four, gap: Spacing.two },
  emptyTitle: { textAlign: 'center' },
  message: { textAlign: 'center' },
  primaryButton: { alignSelf: 'center', backgroundColor: '#b4512c', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 18, marginTop: Spacing.three },
  primaryButtonText: { color: '#ffffff', fontWeight: '700' },
});
