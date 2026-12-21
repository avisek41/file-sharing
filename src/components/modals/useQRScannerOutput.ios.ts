import {
  isScannedCode,
  ScannedObjectType,
  useObjectOutput,
} from 'react-native-vision-camera';
import type {CameraOutput} from 'react-native-vision-camera';

const OBJECT_TYPES: ScannedObjectType[] = ['qr', 'codabar'];

export function useQRScannerOutput(
  onCodeScanned: (value: string) => void,
): CameraOutput {
  return useObjectOutput({
    types: OBJECT_TYPES,
    onObjectsScanned: objects => {
      for (const object of objects) {
        if (isScannedCode(object) && object.value) {
          onCodeScanned(object.value);
          return;
        }
      }
    },
  });
}
