
import { useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';

interface FileUploadProps {
    onUpload: (file: File) => void;
    loading: boolean;
}

export default function FileUpload({
                                       onUpload,
                                       loading,
                                   }: FileUploadProps) {

    const inputRef = useRef<HTMLInputElement>(null);

    const [dragging, setDragging] = useState(false);

    return (

        <div className="space-y-3">

            <h2 className="text-sm font-semibold">
                Import Model
            </h2>

            <input
                ref={inputRef}
                type="file"
                accept=".stl,.obj"
                hidden
                disabled={loading}
                onChange={(event) => {

                    const file = event.target.files?.[0];

                    if (file) {
                        onUpload(file);
                    }

                    event.target.value = '';

                }}
            />

            <button
                type="button"
                disabled={loading}
                onClick={() => inputRef.current?.click()}

                onDragOver={(event) => {
                    event.preventDefault();
                    setDragging(true);
                }}

                onDragLeave={() => setDragging(false)}

                onDrop={(event) => {

                    event.preventDefault();
                    setDragging(false);

                    if (loading) return;

                    const file = event.dataTransfer.files[0];

                    if (file) {
                        onUpload(file);
                    }

                }}

                className={`
          flex w-full flex-col items-center
          gap-3 rounded-xl border-2 border-dashed
          p-6 transition disabled:opacity-50

          ${dragging
                    ? 'border-teal-400 bg-teal-950'
                    : 'border-slate-700 hover:border-teal-500'
                }
        `}
            >

                <UploadCloud
                    size={32}
                    className="text-teal-400"
                />

                <span className="text-sm font-medium">

          {loading
              ? 'Loading model...'
              : 'Click or drag a file here'
          }

        </span>

                <span className="text-xs text-slate-400">
          STL, OBJ · Max 50 MB
        </span>

            </button>

        </div>

    );
}
