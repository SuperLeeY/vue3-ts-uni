import { defineConfig } from "vite";
import uni from "@dcloudio/vite-plugin-uni";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { VantResolver } from "unplugin-vue-components/resolvers";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    uni(),
    AutoImport({
      imports: ["vue", "vue-router", 'uni-app'],
      resolvers: [VantResolver()],
      dts: 'src/types/auto-imports.d.ts',
    }),
    Components({
      resolvers: [VantResolver()],
      dts: 'src/types/auto-components.d.ts',
    })
  ],
  resolve: {
    alias: [
        {
          find: /\@\//,
          replacement: `/src`
        }
      ]
  }
});
