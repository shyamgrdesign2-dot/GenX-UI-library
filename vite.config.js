import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import federation from '@originjs/vite-plugin-federation';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  return {
    plugins: [
      react(),
      tailwindcss(),
      federation({
        name: 'uilibrary',
        filename: 'remoteEntry.js',

        exposes: {
          "./UILibraryApp": "./src/App.jsx",
          "./Components": "./src/customComponent/index.js",
          "./AccordionOpen": "./src/customComponent/AccordionOpen.jsx",
          "./Button": "./src/customComponent/Button.jsx",
          "./CheckBox": "./src/customComponent/CheckBox.jsx",
          "./DateInput": "./src/customComponent/DateInput.jsx",
          "./Dialog": "./src/customComponent/Dialog.jsx",
          "./EdittableCell": "./src/customComponent/EdittableCell.jsx",
          "./Input": "./src/customComponent/Input.jsx",
          "./InputSearch": "./src/customComponent/InputSearch.jsx",
          "./Label": "./src/customComponent/Label.jsx",
          "./LoadingSpinner": "./src/customComponent/LoadingSpinner.jsx",
          "./MultiSelect": "./src/customComponent/MultiSelect.jsx",
          "./NestedSelect": "./src/customComponent/NestedSelect.jsx",
          "./NotFound": "./src/customComponent/NotFound.jsx",
          "./OTPInput": "./src/customComponent/OTPInput.jsx",
          "./Pagination": "./src/customComponent/Pagination.jsx",
          "./Portal": "./src/customComponent/Portal.jsx",
          "./RadioButton": "./src/customComponent/RadioButton.jsx",
          "./SearchBar": "./src/customComponent/SearchBar.jsx",
          "./Select": "./src/customComponent/Select.jsx",
          "./SelectableTable": "./src/customComponent/SelectableTable.jsx",
          "./SkeletonLoader": "./src/customComponent/SkeletonLoader.jsx",
          "./Tab": "./src/customComponent/Tab.jsx",
          "./Table": "./src/customComponent/Table.jsx",
          "./Time": "./src/customComponent/Time.jsx",
          "./UIContext": "./src/context/UIContext.jsx"
        },
        shared: {
          react: { singleton: true, strictVersion: true, requiredVersion: '^19.1.0' },
          'react-dom': { singleton: true, strictVersion: true, requiredVersion: '^19.1.0' },
          'react-router-dom': { singleton: true, requiredVersion: '^6.30.1' },
        }
      }),

      {
        name: 'vite-plugin-reload-endpoint',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/__fullReload') {
              server.hot.send({ type: 'full-reload' });

              res.end('Full reload triggered');
            } else {
              next();
            }
          });
        },
      },
    ],
    // base: import.meta.env.VITE_BASENAME || '/',
    server: {
      host: env.VITE_HOST || 'localhost',
      port: Number(env.VITE_PORT) || 5012,
      cors: true,
    },
    preview: {
      host: env.VITE_HOST || 'localhost',
      port: Number(env.VITE_PORT) || 5012,
      strictPort: true,
      cors: true,
    },
    build: {
      target: 'esnext',
      outDir: 'build',
      assetsDir: 'assets',
      cssCodeSplit: false,
      minify: false,
      rollupOptions: {
        output: {
          format: 'esm',
        },
      },
    },
    resolve: {
      alias: {
        '@assets': path.resolve(__dirname, 'src/assets'),
        '@styles': path.resolve(__dirname, 'src/styles'),
      },
    },
  };
});
