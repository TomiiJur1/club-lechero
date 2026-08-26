import { useEffect, useRef, useState } from 'react';
import { Undo2, Check, X, Eraser } from 'lucide-react';

interface BlurToolProps {
  imageSrc: string;
  onSave: (blurredBlob: Blob) => void;
  onCancel: () => void;
}

const BlurTool = ({ imageSrc, onSave, onCancel }: BlurToolProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [blurredCanvas, setBlurredCanvas] = useState<HTMLCanvasElement | null>(null);
  
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(30);
  
  // Guardamos los "trazos" para poder deshacer (como imágenes base64 completas)
  const [history, setHistory] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;
    img.onload = () => {
      setImage(img);
    };
  }, [imageSrc]);

  useEffect(() => {
    if (!image || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Ajustar el canvas a las dimensiones de la imagen
    canvas.width = image.width;
    canvas.height = image.height;
    
    // Dibujar imagen original
    ctx.drawImage(image, 0, 0);
    
    // Guardar estado inicial en el historial
    setHistory([canvas.toDataURL('image/jpeg', 1.0)]);

    // Crear el canvas borroso oculto
    const blurCvs = document.createElement('canvas');
    blurCvs.width = image.width;
    blurCvs.height = image.height;
    const blurCtx = blurCvs.getContext('2d');
    if (blurCtx) {
      blurCtx.filter = 'blur(20px)';
      blurCtx.drawImage(image, 0, 0);
      setBlurredCanvas(blurCvs);
    }
  }, [image]);

  const drawBlur = (x: number, y: number) => {
    if (!canvasRef.current || !blurredCanvas) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    // Escalamos las coordenadas del mouse (que son relativas al CSS del canvas) 
    // a las coordenadas reales del canvas (píxeles de la imagen original)
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / rect.width;
    const scaleY = canvasRef.current.height / rect.height;
    
    const canvasX = (x - rect.left) * scaleX;
    const canvasY = (y - rect.top) * scaleY;

    // Tamaño de brocha real escalado
    const actualBrushSize = brushSize * scaleX;

    ctx.save();
    ctx.beginPath();
    ctx.arc(canvasX, canvasY, actualBrushSize, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(blurredCanvas, 0, 0);
    ctx.restore();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    drawBlur(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    drawBlur(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    
    // Guardar en el historial
    if (canvasRef.current) {
      setHistory(prev => [...prev, canvasRef.current!.toDataURL('image/jpeg', 1.0)]);
    }
  };

  const handleUndo = () => {
    if (history.length <= 1) return;
    
    const newHistory = [...history];
    newHistory.pop(); // quitar el actual
    const previousState = newHistory[newHistory.length - 1];
    
    setHistory(newHistory);
    
    const img = new Image();
    img.src = previousState;
    img.onload = () => {
      if (canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d');
        ctx?.drawImage(img, 0, 0);
      }
    };
  };

  const handleSave = () => {
    if (!canvasRef.current) return;
    setIsProcessing(true);
    canvasRef.current.toBlob((blob) => {
      if (blob) {
        onSave(blob);
      }
      setIsProcessing(false);
    }, 'image/jpeg', 0.9);
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-[60] flex flex-col animate-fade-in">
      <div className="flex justify-between items-center p-4 bg-black/50 text-white">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Eraser className="w-6 h-6" />
          Herramienta de Difuminado
        </h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-300">Pincel:</span>
            <input 
              type="range" 
              min="10" 
              max="100" 
              value={brushSize} 
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="w-24 accent-primary"
            />
          </div>
          <button
            onClick={handleUndo}
            disabled={history.length <= 1}
            className="p-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 rounded-lg transition-colors"
            title="Deshacer"
          >
            <Undo2 className="w-5 h-5" />
          </button>
          <button
            onClick={onCancel}
            className="p-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-white"
            title="Cancelar"
          >
            <X className="w-5 h-5" />
          </button>
          <button
            onClick={handleSave}
            disabled={isProcessing}
            className="px-4 py-2 bg-primary hover:bg-primary-dark rounded-lg font-medium flex items-center gap-2 transition-colors disabled:opacity-70"
          >
            {isProcessing ? 'Procesando...' : <Check className="w-5 h-5" />}
            {isProcessing ? '' : 'Aplicar y Guardar'}
          </button>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center p-4 overflow-hidden" ref={containerRef}>
        {!image ? (
          <div className="text-white animate-pulse">Cargando imagen...</div>
        ) : (
          <div className="relative max-h-full max-w-full flex items-center justify-center">
            <p className="absolute -top-10 text-white/70 text-sm">Mantén presionado y arrastra para difuminar rostros.</p>
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="max-w-full max-h-[80vh] object-contain cursor-crosshair rounded-lg shadow-2xl touch-none"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default BlurTool;
