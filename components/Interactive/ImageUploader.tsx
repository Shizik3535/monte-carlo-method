'use client';

import { useCallback, useState } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageLoad: (img: HTMLImageElement) => void;
  onClear: () => void;
  hasImage: boolean;
}

export default function ImageUploader({
  onImageLoad,
  onClear,
  hasImage,
}: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => onImageLoad(img);
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    },
    [onImageLoad]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  if (hasImage) {
    return (
      <div className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-3 dark:border-green-800 dark:bg-green-950/30">
        <ImageIcon className="h-5 w-5 text-green-600" />
        <span className="flex-1 text-sm font-medium text-green-700 dark:text-green-300">
          Изображение загружено
        </span>
        <button
          onClick={onClear}
          className="rounded-md p-1 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/50"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
        isDragging
          ? 'border-blue-400 bg-blue-50 dark:border-blue-600 dark:bg-blue-950/30'
          : 'border-slate-300 bg-slate-50 hover:border-slate-400 dark:border-slate-600 dark:bg-slate-800/50'
      }`}
    >
      <Upload
        className={`mb-3 h-8 w-8 ${
          isDragging ? 'text-blue-500' : 'text-slate-400'
        }`}
      />
      <p className="mb-1 text-sm font-medium text-slate-700 dark:text-slate-300">
        Перетащите изображение сюда
      </p>
      <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
        или нажмите для выбора файла
      </p>
      <input
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="absolute inset-0 cursor-pointer opacity-0"
      />
    </div>
  );
}
