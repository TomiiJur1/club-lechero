import { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { getCroppedImg } from '../../utils/cropImage';

interface ImageCropperProps {
  imageSrc: string;
  onCropDone: (croppedBlob: Blob) => void;
  onCropCancel: () => void;
}

const ImageCropper = ({ imageSrc, onCropDone, onCropCancel }: ImageCropperProps) => {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [aspect, setAspect] = useState<number>(4 / 3);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);

  const onCropComplete = useCallback((_croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleDone = async () => {
    try {
      const croppedBlob = await getCroppedImg(imageSrc, croppedAreaPixels);
      if (croppedBlob) {
        onCropDone(croppedBlob);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-[60] flex flex-col items-center justify-center p-4">
      <div className="relative w-full max-w-2xl h-[50vh] bg-gray-900 rounded-xl overflow-hidden">
        <Cropper
          image={imageSrc}
          crop={crop}
          zoom={zoom}
          aspect={aspect}
          onCropChange={setCrop}
          onCropComplete={onCropComplete}
          onZoomChange={setZoom}
        />
      </div>

      <div className="w-full max-w-2xl mt-6 px-4 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-white">
          <span className="text-sm font-medium w-24">Proporción:</span>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setAspect(4 / 3)} className={`px-3 py-1 rounded text-sm ${aspect === 4/3 ? 'bg-primary' : 'bg-gray-700'}`}>4:3 (Horizontal)</button>
            <button onClick={() => setAspect(3 / 4)} className={`px-3 py-1 rounded text-sm ${aspect === 3/4 ? 'bg-primary' : 'bg-gray-700'}`}>3:4 (Vertical)</button>
            <button onClick={() => setAspect(1 / 1)} className={`px-3 py-1 rounded text-sm ${aspect === 1/1 ? 'bg-primary' : 'bg-gray-700'}`}>1:1 (Cuadrado)</button>
            <button onClick={() => setAspect(16 / 9)} className={`px-3 py-1 rounded text-sm ${aspect === 16/9 ? 'bg-primary' : 'bg-gray-700'}`}>16:9 (Panorámica)</button>
          </div>
        </div>

        <div className="flex items-center gap-4 text-white">
          <span className="text-sm font-medium w-24">Zoom:</span>
          <input
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="w-full accent-primary"
          />
        </div>
      </div>
      
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <button
          onClick={onCropCancel}
          className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
        >
          Cancelar
        </button>
        <button
          onClick={async () => {
            // Bypass crop, just fetch the original blob
            const res = await fetch(imageSrc);
            const blob = await res.blob();
            onCropDone(blob);
          }}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Usar Foto Original (Sin recortar)
        </button>
        <button
          onClick={handleDone}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors"
        >
          Confirmar Recorte
        </button>
      </div>
    </div>
  );
};

export default ImageCropper;
