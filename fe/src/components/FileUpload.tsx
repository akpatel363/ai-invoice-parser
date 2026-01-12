import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, File, X } from "lucide-react";
import { cn } from "../lib/utils";
import { Button } from "./ui/button";

type FileUploadProps = {
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
  disabled?: boolean;
};

export function FileUpload({
  onFileSelect,
  selectedFile,
  disabled,
}: FileUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles?.length > 0) {
        onFileSelect(acceptedFiles[0]);
      }
    },
    [onFileSelect],
  );

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(null);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
    multiple: false,
    disabled: disabled || !!selectedFile,
  });

  return (
    <div className="w-full max-w-sm mx-auto">
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-lg p-6 transition-colors cursor-pointer flex flex-col items-center justify-center gap-2 min-h-[150px]",
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-gray-300 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800/50",
          disabled && "opacity-50 cursor-not-allowed hover:bg-transparent",
          selectedFile &&
            "border-solid border-green-500 bg-green-50/50 dark:bg-green-900/10 dark:border-green-800",
        )}
      >
        <input {...getInputProps()} />

        {selectedFile ? (
          <div className="flex flex-col items-center gap-2">
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
              <File className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <p className="font-medium text-sm text-center px-2 break-all">
              {selectedFile.name}
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="text-red-500 hover:text-red-700 hover:bg-red-50 h-8"
              onClick={removeFile}
              disabled={disabled}
            >
              <X className="w-4 h-4 mr-1" /> Remove
            </Button>
          </div>
        ) : (
          <>
            <div className="p-3 bg-gray-100 dark:bg-zinc-800 rounded-full">
              <UploadCloud className="w-6 h-6 text-gray-500 dark:text-zinc-400" />
            </div>
            <div className="text-center">
              <p className="font-medium text-sm">
                {isDragActive
                  ? "Drop the PDF here"
                  : "Click to upload or drag and drop"}
              </p>
              <p className="text-xs text-gray-500 mt-1">PDF (max 1 file)</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
