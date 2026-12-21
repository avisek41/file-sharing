import {
  TargetBarcodeFormat,
  useBarcodeScannerOutput,
} from 'react-native-vision-camera-barcode-scanner';
import type {CameraOutput} from 'react-native-vision-camera';

const BARCODE_FORMATS: TargetBarcodeFormat[] = ['qr-code', 'codabar'];

export function useQRScannerOutput(
  onCodeScanned: (value: string) => void,
): CameraOutput {
  return useBarcodeScannerOutput({
    barcodeFormats: BARCODE_FORMATS,
    onBarcodeScanned: codes => {
      if (codes?.length > 0 && codes[0].rawValue) {
        onCodeScanned(codes[0].rawValue);
      }
    },
    onError: error => {
      console.log('Barcode scanner error:', error);
    },
  });
}
