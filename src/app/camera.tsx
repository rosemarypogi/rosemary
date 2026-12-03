import { CameraView, type CameraType, useCameraPermissions } from 'expo-camera';
import * as FileSystem from 'expo-file-system/legacy';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Image, Pressable, SafeAreaView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

export default function CameraScreen() {
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [savedPhotoPath, setSavedPhotoPath] = useState<string | null>(null);
  const [saveError, setSaveError] = useState('');
  const [isCameraReady, setIsCameraReady] = useState(false);

  if (!permission) {
    return <View style={styles.centered}><ThemedText>Checking camera permission...</ThemedText></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <ThemedText type="subtitle" style={styles.centeredText}>Camera access</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.centeredText}>
          Allow camera access to take a profile photo.
        </ThemedText>
        <Pressable onPress={requestPermission} style={styles.primaryButton}>
          <ThemedText style={styles.primaryButtonText}>Allow camera</ThemedText>
        </Pressable>
        <Pressable onPress={() => router.back()}>
          <ThemedText type="linkPrimary">Go back</ThemedText>
        </Pressable>
      </View>
    );
  }

  async function takePicture() {
    if (!cameraRef.current || !isCameraReady) {
      return;
    }

    try {
      const picture = await cameraRef.current.takePictureAsync({ quality: 0.85 });
      if (!picture || !FileSystem.documentDirectory) {
        return;
      }

      const photosDirectory = `${FileSystem.documentDirectory}photos/`;
      await FileSystem.makeDirectoryAsync(photosDirectory, { intermediates: true });

      const fileName = `photo-${Date.now()}.jpg`;
      const savedPath = `${photosDirectory}${fileName}`;
      await FileSystem.copyAsync({ from: picture.uri, to: savedPath });

      setPhotoUri(savedPath);
      setSavedPhotoPath(savedPath);
      setSaveError('');
    } catch {
      setSaveError('The photo could not be saved. Please try again.');
    }
  }

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={facing}
        mode="picture"
        onCameraReady={() => setIsCameraReady(true)}
      />
      <SafeAreaView style={styles.overlay}>
        <View style={styles.topBar}>
          <Pressable onPress={() => router.back()}>
            <ThemedText style={styles.overlayText}>Close</ThemedText>
          </Pressable>
          <ThemedText style={styles.overlayTitle}>Take a photo</ThemedText>
          <Pressable onPress={() => setFacing((current) => (current === 'back' ? 'front' : 'back'))}>
            <ThemedText style={styles.overlayText}>Flip</ThemedText>
          </Pressable>
        </View>

        <View style={styles.bottomBar}>
          {photoUri ? (
            <>
              <Image source={{ uri: photoUri }} style={styles.preview} />
              {!!savedPhotoPath && <ThemedText style={styles.savedText}>Saved in the app photos folder</ThemedText>}
              {!!saveError && <ThemedText style={styles.errorText}>{saveError}</ThemedText>}
              <Pressable onPress={() => { setPhotoUri(null); setSavedPhotoPath(null); setSaveError(''); }} style={styles.secondaryButton}>
                <ThemedText style={styles.secondaryButtonText}>Retake</ThemedText>
              </Pressable>
              <Pressable onPress={() => router.back()} style={styles.primaryButton}>
                <ThemedText style={styles.primaryButtonText}>Use photo</ThemedText>
              </Pressable>
            </>
          ) : (
            <Pressable onPress={takePicture} style={styles.shutter} disabled={!isCameraReady}>
              <View style={[styles.shutterInner, !isCameraReady && styles.disabled]} />
            </Pressable>
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#151515' },
  camera: { flex: 1 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24, backgroundColor: '#f4f1ea' },
  centeredText: { textAlign: 'center' },
  overlay: { ...StyleSheet.absoluteFill, justifyContent: 'space-between' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 24 },
  overlayTitle: { color: '#ffffff', fontWeight: '700' },
  overlayText: { color: '#ffffff', fontWeight: '700' },
  bottomBar: { alignItems: 'center', gap: 16, padding: 32 },
  shutter: { width: 76, height: 76, borderRadius: 38, borderWidth: 4, borderColor: '#ffffff', alignItems: 'center', justifyContent: 'center' },
  shutterInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#ffffff' },
  preview: { width: 120, height: 120, borderRadius: 12 },
  primaryButton: { backgroundColor: '#b4512c', borderRadius: 8, paddingHorizontal: 20, paddingVertical: 12 },
  primaryButtonText: { color: '#ffffff', fontWeight: '700' },
  secondaryButton: { backgroundColor: '#ffffff', borderRadius: 8, paddingHorizontal: 20, paddingVertical: 12 },
  secondaryButtonText: { color: '#242321', fontWeight: '700' },
  savedText: { color: '#28734a', fontWeight: '700', textAlign: 'center' },
  errorText: { color: '#b3261e', textAlign: 'center' },
  disabled: { opacity: 0.5 },
});
