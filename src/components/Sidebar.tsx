
import FileUpload from './FileUpload';
import ModelControls from './ModelControls';
import ModelInfo from './ModelInfo';

import type {
    LoadedModel,
    ModelSettings,
} from '../types/model';

interface SidebarProps {
    model: LoadedModel | null;
    settings: ModelSettings;
    loading: boolean;
    error: string | null;

    onUpload: (file: File) => void;

    onSettingsChange: (
        settings: ModelSettings
    ) => void;

    onReset: () => void;
    onResetCamera: () => void;
    onRemove: () => void;
}

export default function Sidebar({
                                    model,
                                    settings,
                                    loading,
                                    error,
                                    onUpload,
                                    onSettingsChange,
                                    onReset,
                                    onResetCamera,
                                    onRemove,
                                }: SidebarProps) {

    return (

        <aside className="
      w-full shrink-0 space-y-6
      overflow-y-auto bg-slate-900
      p-5 lg:w-80 lg:border-r
      lg:border-slate-800
    ">

            <FileUpload
                onUpload={onUpload}
                loading={loading}
            />

            {error && (

                <div
                    role="alert"
                    className="
            rounded-lg border border-red-900
            bg-red-950 p-3 text-sm text-red-300
          "
                >
                    {error}
                </div>

            )}

            {model && (

                <button
                    onClick={onRemove}
                    disabled={loading}
                    className="
            w-full rounded-lg border
            border-slate-700 p-2 text-sm
            text-slate-300 hover:bg-slate-800
            disabled:opacity-50
          "
                >

                    Remove Model

                </button>

            )}

            <hr className="border-slate-800" />

            <ModelControls
                settings={settings}
                onChange={onSettingsChange}
                onReset={onReset}
                onResetCamera={onResetCamera}
            />

            <hr className="border-slate-800" />

            <ModelInfo model={model} />

        </aside>

    );
}
