
import { Info } from 'lucide-react';

import type { LoadedModel } from '../types/model';

interface ModelInfoProps {
    model: LoadedModel | null;
}

export default function ModelInfo({
                                      model,
                                  }: ModelInfoProps) {

    const rows = model
        ? [
            ['File name', model.name],
            ['Format', model.format],
            ['File size',
                `${(model.fileSize / 1024).toFixed(2)} KB`
            ],
            ['Vertex entries',
                model.vertices.toLocaleString()
            ],
            ['Triangles',
                model.triangles.toLocaleString()
            ],
            ['Width', model.dimensions.width.toFixed(2)],
            ['Height', model.dimensions.height.toFixed(2)],
            ['Depth', model.dimensions.depth.toFixed(2)],
        ]
        : [
            ['Model', 'Demo Torus Knot'],
            ['Format', 'Built-in geometry'],
        ];

    return (

        <div className="space-y-3">

            <h2 className="flex items-center gap-2 text-sm font-semibold">

                <Info size={16} />

                Model Information

            </h2>

            <div className="rounded-xl bg-slate-950 p-3">

                {rows.map(([label, value]) => (

                    <div
                        key={label}
                        className="
              flex items-start justify-between
              gap-3 border-b border-slate-800
              py-2 text-xs last:border-b-0
            "
                    >

            <span className="shrink-0 text-slate-400">
              {label}
            </span>

                        <span className="min-w-0 break-all text-right">
              {value}
            </span>

                    </div>

                ))}

            </div>

            {model && (

                <p className="text-xs text-slate-500">

                    Dimensions are in original file units.
                    Display scaling does not modify the source file.

                </p>

            )}

        </div>

    );
}
