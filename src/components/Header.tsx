
// @ts-ignore
// @ts-ignore
// @ts-ignore
import {
    Box,
    Code2
} from 'lucide-react';

export default function Header() {

    return (

        <header className="
      flex items-center justify-between
      border-b border-slate-800
      bg-slate-950 px-5 py-4
    ">

            <div className="flex items-center gap-3">

                <div className="rounded-xl bg-teal-950 p-3">

                    <Box
                        size={26}
                        className="text-teal-400"
                    />

                </div>

                <div>

                    <h1 className="text-xl font-bold">

                        Med<span className="text-teal-400">Mesh</span>

                    </h1>

                    <p className="text-xs text-slate-400">

                        Interactive 3D Model Viewer

                    </p>

                </div>

            </div>

            <a
                href="https://github.com/B6800/3d-viewer.git"
                target="_blank"
                rel="noopener noreferrer"
                className="
          flex items-center gap-2
          rounded-lg border border-slate-700
          px-3 py-2 text-sm
          hover:bg-slate-800
        "
            >

                <Code2 size={17} />

                <span className="hidden sm:inline">
          GitHub
        </span>

            </a>

        </header>

    );
}
