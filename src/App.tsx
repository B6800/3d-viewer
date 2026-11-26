
import { useEffect, useState } from 'react';
import { Mesh } from 'three';

import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Viewer from './components/Viewer';

import { loadModel } from './utils/modelLoader';

import type {
  LoadedModel,
  ModelSettings,
} from './types/model';

const DEFAULT_SETTINGS: ModelSettings = {
  color: '#2dd4bf',
  wireframe: false,
  scale: 1,
};

export default function App() {

  const [model, setModel] =
      useState<LoadedModel | null>(null);

  const [settings, setSettings] =
      useState<ModelSettings>(DEFAULT_SETTINGS);

  const [loading, setLoading] =
      useState(false);

  const [error, setError] =
      useState<string | null>(null);

  const [resetKey, setResetKey] =
      useState(0);

  // Release geometry when an imported model is replaced.
  useEffect(() => {

    return () => {

      model?.object.traverse((child) => {

        if (child instanceof Mesh) {
          child.geometry.dispose();
        }

      });

    };

  }, [model]);

  async function handleUpload(file: File) {

    setLoading(true);
    setError(null);

    try {

      const loadedModel = await loadModel(file);

      setModel(loadedModel);

      setSettings({ ...DEFAULT_SETTINGS });

      setResetKey((previous) => previous + 1);

    } catch (err) {

      setError(
          err instanceof Error
              ? err.message
              : 'Failed to load the model.'
      );

    } finally {

      setLoading(false);

    }

  }

  function resetCamera() {

    setResetKey((previous) => previous + 1);

  }

  function resetSettings() {

    setSettings({ ...DEFAULT_SETTINGS });

  }

  function removeModel() {

    setModel(null);
    setError(null);
    resetSettings();
    resetCamera();

  }

  return (

      <div className="
    flex min-h-screen flex-col
    bg-slate-950 text-slate-100
    lg:h-dvh lg:overflow-hidden
">

        <Header />

        <main className="
    flex flex-1 min-h-0 flex-col
    lg:flex-row lg:overflow-hidden
">

          <Sidebar
              model={model}
              settings={settings}
              loading={loading}
              error={error}
              onUpload={handleUpload}
              onSettingsChange={setSettings}
              onReset={resetSettings}
              onResetCamera={resetCamera}
              onRemove={removeModel}
          />

          <section className="
    relative h-[65vh] min-w-0
    lg:h-auto lg:flex-1 lg:min-h-0
    overflow-hidden
">

            <div className="
            pointer-events-none absolute
            left-4 top-4 z-10
            rounded-lg border border-slate-700
            bg-slate-900/80 px-3 py-2
          ">

              <p className="text-xs font-medium text-teal-400">

                3D VIEWPORT

              </p>

              <p className="text-xs text-slate-400">

                {model?.name ?? 'Demo Model'}

              </p>

            </div>

            <Viewer
                model={model}
                settings={settings}
                resetKey={resetKey}
            />

            <div className="
            pointer-events-none absolute
            bottom-4 left-4 rounded-lg
            bg-slate-900/80 p-3
            text-xs text-slate-400
          ">

              <p>Left mouse: Rotate</p>
              <p>Right mouse: Pan</p>
              <p>Scroll: Zoom</p>

            </div>

          </section>

        </main>

      </div>

  );
}
