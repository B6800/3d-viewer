
import {
    RotateCcw,
    Focus,
    SlidersHorizontal,
} from 'lucide-react';

import type { ModelSettings } from '../types/model';

interface ModelControlsProps {
    settings: ModelSettings;
    onChange: (settings: ModelSettings) => void;
    onReset: () => void;
    onResetCamera: () => void;
}

export default function ModelControls({
                                          settings,
                                          onChange,
                                          onReset,
                                          onResetCamera,
                                      }: ModelControlsProps) {

    const colors = [
        '#2dd4bf',
        '#60a5fa',
        '#f87171',
        '#fbbf24',
        '#c084fc',
        '#e2e8f0',
    ];

    return (

        <div className="space-y-5">

            <h2 className="flex items-center gap-2 text-sm font-semibold">
                <SlidersHorizontal size={16} />
                Model Controls
            </h2>

            {/* Colour selection */}

            <div className="space-y-3">

                <label
                    htmlFor="model-color"
                    className="text-sm text-slate-400"
                >
                    Model Colour
                </label>

                <div className="flex flex-wrap gap-2">

                    {colors.map((color) => (

                        <button
                            key={color}
                            aria-label={`Select colour ${color}`}
                            aria-pressed={settings.color === color}
                            onClick={() =>
                                onChange({ ...settings, color })
                            }

                            style={{ backgroundColor: color }}

                            className={`
                h-7 w-7 rounded-full

                ${settings.color === color
                                ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900'
                                : ''
                            }
              `}
                        />

                    ))}

                </div>

                <input
                    id="model-color"
                    type="color"
                    value={settings.color}
                    onChange={(event) =>
                        onChange({
                            ...settings,
                            color: event.target.value,
                        })
                    }
                    className="h-9 w-full cursor-pointer"
                />

            </div>

            {/* Wireframe mode */}

            <label className="flex items-center justify-between text-sm">

                Wireframe Mode

                <input
                    type="checkbox"
                    checked={settings.wireframe}
                    onChange={(event) =>
                        onChange({
                            ...settings,
                            wireframe: event.target.checked,
                        })
                    }
                    className="accent-teal-500"
                />

            </label>

            {/* Model scale */}

            <div className="space-y-2">

                <div className="flex justify-between text-sm">

                    <label htmlFor="model-scale">
                        Scale
                    </label>

                    <span className="text-teal-400">
            {settings.scale.toFixed(1)}x
          </span>

                </div>

                <input
                    id="model-scale"
                    type="range"
                    min="0.5"
                    max="2"
                    step="0.1"
                    value={settings.scale}
                    onChange={(event) =>
                        onChange({
                            ...settings,
                            scale: Number(event.target.value),
                        })
                    }
                    className="w-full"
                />

            </div>

            {/* Reset buttons */}

            <button
                onClick={onResetCamera}
                className="
          flex w-full items-center justify-center
          gap-2 rounded-lg border border-slate-700
          p-2.5 text-sm hover:bg-slate-800
        "
            >
                <Focus size={16} />
                Reset Camera
            </button>

            <button
                onClick={onReset}
                className="
          flex w-full items-center justify-center
          gap-2 rounded-lg bg-teal-600 p-2.5
          text-sm font-medium hover:bg-teal-500
        "
            >
                <RotateCcw size={16} />
                Reset Settings
            </button>

        </div>

    );
}
