import React, { useRef, useState } from 'react';
import { Camera, X, Image as ImageIcon } from 'lucide-react';
import RpgButton from './RpgButton';
import { readFileAsDataURL, resizeToSquare } from '../utils/imageSquare';

const ImagePicker = ({ onImageSelected, onImageRemoved, existingImage }) => {
  const fileInputRef = useRef(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    try {
      const dataUrl = await readFileAsDataURL(file);
      const squareDataUrl = await resizeToSquare(dataUrl, 512);
      onImageSelected(squareDataUrl);
    } catch (err) {
      console.error("Error processing image:", err);
    } finally {
      setLoading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="space-y-4">
      <label className="block text-[10px] mb-2 uppercase text-emerald-500 font-bold">
        ATTACH VISUALS (OPTIONAL)
      </label>
      
      <input 
        type="file" 
        className="hidden" 
        accept="image/*" 
        ref={fileInputRef}
        onChange={handleFileChange}
      />

      <div className="flex gap-4">
        {!existingImage ? (
          <RpgButton 
            onClick={triggerFileInput} 
            className="flex items-center gap-2 py-4 px-6 border-dashed opacity-80"
            disabled={loading}
          >
            {loading ? (
              <span className="animate-pulse">PROCESSING...</span>
            ) : (
              <>
                <Camera size={16} />
                <span>UPLOAD SPRITE</span>
              </>
            )}
          </RpgButton>
        ) : (
          <div className="relative group">
            <div className="w-32 h-32 border-4 border-black bg-emerald-950 overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <img 
                src={existingImage} 
                alt="Preview" 
                className="w-full h-full object-cover pixelated"
              />
            </div>
            <button 
              type="button"
              onClick={onImageRemoved}
              className="absolute -top-4 -right-4 bg-red-800 border-2 border-black p-1 hover:bg-red-700 transition-colors z-10"
            >
              <X size={14} className="text-white" />
            </button>
            <div className="absolute inset-x-0 bottom-0 bg-black/60 text-[8px] text-center py-1 font-bold">
              1:1 SPRITE
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImagePicker;
