var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// package.json
var package_exports = {};
__export(package_exports, {
  default: () => package_default
});
var package_default;
var init_package = __esm({
  "package.json"() {
    package_default = {
      name: "storybook-addon-kobber-usage",
      version: "0.0.0",
      description: "Show usage based on results of integration-checker",
      keywords: [
        "storybook-addon"
      ],
      repository: {
        type: "git",
        url: "https://github.com/GyldendalDigital/kobber/"
      },
      license: "MIT",
      author: "Gyldendal <ola.imerslund@gyldendal.no>",
      type: "module",
      exports: {
        ".": {
          types: "./dist/index.d.ts",
          default: "./dist/index.js"
        },
        "./preview": {
          types: "./dist/preview.d.ts",
          default: "./dist/preview.js"
        },
        "./preset": "./dist/preset.js",
        "./manager": "./dist/manager.js",
        "./manager-helpers": "./dist/manager-helpers.js",
        "./package.json": "./package.json"
      },
      files: [
        "dist/**/*",
        "README.md",
        "*.js",
        "*.d.ts"
      ],
      scripts: {
        prebuild: `node -e "fs.rmSync('./dist', { recursive: true, force: true })"`,
        build: "tsup",
        "build-storybook": "storybook build",
        "build:watch": "npm run build -- --watch",
        "eject-ts": "zx scripts/eject-typescript.js",
        format: "prettier --write .",
        lint: "eslint --cache .",
        "lint:fix": "pnpm lint --fix",
        prerelease: "zx scripts/prepublish-checks.js",
        release: "npm run build && auto shipit",
        start: 'run-p build:watch "storybook --quiet"',
        storybook: "storybook dev -p 6006",
        test: 'echo "Error: no test specified" && exit 1'
      },
      devDependencies: {
        "@eslint/js": "^9.36.0",
        "@storybook/addon-docs": "next",
        "@storybook/icons": "^2.0.0",
        "@storybook/react-vite": "next",
        "@types/node": "^20",
        "@types/react": "^18.2.65",
        "@types/react-dom": "^18.2.21",
        "@vitejs/plugin-react": "^4.7.0",
        auto: "^11.3.0",
        boxen: "^8.0.1",
        eslint: "^9.36.0",
        "eslint-config-prettier": "^10.1.8",
        "eslint-plugin-prettier": "^5.5.4",
        "eslint-plugin-react": "^7.37.5",
        "eslint-plugin-storybook": "next",
        "npm-run-all2": "^8.0.4",
        prettier: "^3.6.2",
        prompts: "^2.4.2",
        react: "^18.2.0",
        "react-dom": "^18.2.0",
        storybook: "next",
        "ts-dedent": "^2.2.0",
        tsup: "^8.5.0",
        typescript: "^5.8.3",
        "typescript-eslint": "^8.44.1",
        vite: "^7.0.5",
        zx: "^8.7.1"
      },
      peerDependencies: {
        storybook: "*"
      },
      publishConfig: {
        access: "public"
      },
      bundler: {
        managerEntries: [
          "src/manager.tsx",
          "src/manager-helpers.tsx"
        ],
        previewEntries: [
          "src/preview.ts",
          "src/index.ts"
        ],
        nodeEntries: [
          "src/preset.ts"
        ]
      },
      storybook: {
        displayName: "Kobber Usage",
        supportedFrameworks: [
          "react",
          "vue",
          "angular",
          "web-components",
          "ember",
          "html",
          "svelte",
          "preact",
          "react-native"
        ],
        icon: "https://user-images.githubusercontent.com/321738/63501763-88dbf600-c4cc-11e9-96cd-94adadc2fd72.png"
      },
      packageManager: "pnpm@10.22.0+sha512.bf049efe995b28f527fd2b41ae0474ce29186f7edcb3bf545087bd61fbbebb2bf75362d1307fda09c2d288e1e499787ac12d4fcb617a974718a6051f2eee741c"
    };
  }
});

// tsup.config.ts
import { defineConfig } from "tsup";
var NODE_TARGET = "node20.19";
var tsup_config_default = defineConfig(async () => {
  const packageJson = (await Promise.resolve().then(() => (init_package(), package_exports))).default;
  const {
    bundler: { managerEntries = [], previewEntries = [], nodeEntries = [] }
  } = packageJson;
  const commonConfig = {
    /*
     keep this line commented until https://github.com/egoist/tsup/issues/1270 is resolved
     clean: options.watch ? false : true,
    */
    clean: false,
    format: ["esm"],
    treeshake: true,
    splitting: true,
    /*
     The following packages are provided by Storybook and should always be externalized
     Meaning they shouldn't be bundled with the addon, and they shouldn't be regular dependencies either
    */
    external: ["react", "react-dom", "@storybook/icons"]
  };
  const configs = [];
  if (managerEntries.length) {
    configs.push({
      ...commonConfig,
      entry: managerEntries,
      platform: "browser",
      target: "esnext"
      // we can use esnext for manager entries since Storybook will bundle the addon's manager entries again anyway
    });
  }
  if (previewEntries.length) {
    configs.push({
      ...commonConfig,
      entry: previewEntries,
      platform: "browser",
      target: "esnext",
      // we can use esnext for preview entries since the builders will bundle the addon's preview entries again anyway
      dts: true
    });
  }
  if (nodeEntries.length) {
    configs.push({
      ...commonConfig,
      entry: nodeEntries,
      platform: "node",
      target: NODE_TARGET
    });
  }
  return configs;
});
export {
  tsup_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsicGFja2FnZS5qc29uIiwgInRzdXAuY29uZmlnLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJ7XG4gIFwibmFtZVwiOiBcInN0b3J5Ym9vay1hZGRvbi1rb2JiZXItdXNhZ2VcIixcbiAgXCJ2ZXJzaW9uXCI6IFwiMC4wLjBcIixcbiAgXCJkZXNjcmlwdGlvblwiOiBcIlNob3cgdXNhZ2UgYmFzZWQgb24gcmVzdWx0cyBvZiBpbnRlZ3JhdGlvbi1jaGVja2VyXCIsXG4gIFwia2V5d29yZHNcIjogW1xuICAgIFwic3Rvcnlib29rLWFkZG9uXCJcbiAgXSxcbiAgXCJyZXBvc2l0b3J5XCI6IHtcbiAgICBcInR5cGVcIjogXCJnaXRcIixcbiAgICBcInVybFwiOiBcImh0dHBzOi8vZ2l0aHViLmNvbS9HeWxkZW5kYWxEaWdpdGFsL2tvYmJlci9cIlxuICB9LFxuICBcImxpY2Vuc2VcIjogXCJNSVRcIixcbiAgXCJhdXRob3JcIjogXCJHeWxkZW5kYWwgPG9sYS5pbWVyc2x1bmRAZ3lsZGVuZGFsLm5vPlwiLFxuICBcInR5cGVcIjogXCJtb2R1bGVcIixcbiAgXCJleHBvcnRzXCI6IHtcbiAgICBcIi5cIjoge1xuICAgICAgXCJ0eXBlc1wiOiBcIi4vZGlzdC9pbmRleC5kLnRzXCIsXG4gICAgICBcImRlZmF1bHRcIjogXCIuL2Rpc3QvaW5kZXguanNcIlxuICAgIH0sXG4gICAgXCIuL3ByZXZpZXdcIjoge1xuICAgICAgXCJ0eXBlc1wiOiBcIi4vZGlzdC9wcmV2aWV3LmQudHNcIixcbiAgICAgIFwiZGVmYXVsdFwiOiBcIi4vZGlzdC9wcmV2aWV3LmpzXCJcbiAgICB9LFxuICAgIFwiLi9wcmVzZXRcIjogXCIuL2Rpc3QvcHJlc2V0LmpzXCIsXG4gICAgXCIuL21hbmFnZXJcIjogXCIuL2Rpc3QvbWFuYWdlci5qc1wiLFxuICAgIFwiLi9tYW5hZ2VyLWhlbHBlcnNcIjogXCIuL2Rpc3QvbWFuYWdlci1oZWxwZXJzLmpzXCIsXG4gICAgXCIuL3BhY2thZ2UuanNvblwiOiBcIi4vcGFja2FnZS5qc29uXCJcbiAgfSxcbiAgXCJmaWxlc1wiOiBbXG4gICAgXCJkaXN0LyoqLypcIixcbiAgICBcIlJFQURNRS5tZFwiLFxuICAgIFwiKi5qc1wiLFxuICAgIFwiKi5kLnRzXCJcbiAgXSxcbiAgXCJzY3JpcHRzXCI6IHtcbiAgICBcInByZWJ1aWxkXCI6IFwibm9kZSAtZSBcXFwiZnMucm1TeW5jKCcuL2Rpc3QnLCB7IHJlY3Vyc2l2ZTogdHJ1ZSwgZm9yY2U6IHRydWUgfSlcXFwiXCIsXG4gICAgXCJidWlsZFwiOiBcInRzdXBcIixcbiAgICBcImJ1aWxkLXN0b3J5Ym9va1wiOiBcInN0b3J5Ym9vayBidWlsZFwiLFxuICAgIFwiYnVpbGQ6d2F0Y2hcIjogXCJucG0gcnVuIGJ1aWxkIC0tIC0td2F0Y2hcIixcbiAgICBcImVqZWN0LXRzXCI6IFwienggc2NyaXB0cy9lamVjdC10eXBlc2NyaXB0LmpzXCIsXG4gICAgXCJmb3JtYXRcIjogXCJwcmV0dGllciAtLXdyaXRlIC5cIixcbiAgICBcImxpbnRcIjogXCJlc2xpbnQgLS1jYWNoZSAuXCIsXG4gICAgXCJsaW50OmZpeFwiOiBcInBucG0gbGludCAtLWZpeFwiLFxuICAgIFwicHJlcmVsZWFzZVwiOiBcInp4IHNjcmlwdHMvcHJlcHVibGlzaC1jaGVja3MuanNcIixcbiAgICBcInJlbGVhc2VcIjogXCJucG0gcnVuIGJ1aWxkICYmIGF1dG8gc2hpcGl0XCIsXG4gICAgXCJzdGFydFwiOiBcInJ1bi1wIGJ1aWxkOndhdGNoIFxcXCJzdG9yeWJvb2sgLS1xdWlldFxcXCJcIixcbiAgICBcInN0b3J5Ym9va1wiOiBcInN0b3J5Ym9vayBkZXYgLXAgNjAwNlwiLFxuICAgIFwidGVzdFwiOiBcImVjaG8gXFxcIkVycm9yOiBubyB0ZXN0IHNwZWNpZmllZFxcXCIgJiYgZXhpdCAxXCJcbiAgfSxcbiAgXCJkZXZEZXBlbmRlbmNpZXNcIjoge1xuICAgIFwiQGVzbGludC9qc1wiOiBcIl45LjM2LjBcIixcbiAgICBcIkBzdG9yeWJvb2svYWRkb24tZG9jc1wiOiBcIm5leHRcIixcbiAgICBcIkBzdG9yeWJvb2svaWNvbnNcIjogXCJeMi4wLjBcIixcbiAgICBcIkBzdG9yeWJvb2svcmVhY3Qtdml0ZVwiOiBcIm5leHRcIixcbiAgICBcIkB0eXBlcy9ub2RlXCI6IFwiXjIwXCIsXG4gICAgXCJAdHlwZXMvcmVhY3RcIjogXCJeMTguMi42NVwiLFxuICAgIFwiQHR5cGVzL3JlYWN0LWRvbVwiOiBcIl4xOC4yLjIxXCIsXG4gICAgXCJAdml0ZWpzL3BsdWdpbi1yZWFjdFwiOiBcIl40LjcuMFwiLFxuICAgIFwiYXV0b1wiOiBcIl4xMS4zLjBcIixcbiAgICBcImJveGVuXCI6IFwiXjguMC4xXCIsXG4gICAgXCJlc2xpbnRcIjogXCJeOS4zNi4wXCIsXG4gICAgXCJlc2xpbnQtY29uZmlnLXByZXR0aWVyXCI6IFwiXjEwLjEuOFwiLFxuICAgIFwiZXNsaW50LXBsdWdpbi1wcmV0dGllclwiOiBcIl41LjUuNFwiLFxuICAgIFwiZXNsaW50LXBsdWdpbi1yZWFjdFwiOiBcIl43LjM3LjVcIixcbiAgICBcImVzbGludC1wbHVnaW4tc3Rvcnlib29rXCI6IFwibmV4dFwiLFxuICAgIFwibnBtLXJ1bi1hbGwyXCI6IFwiXjguMC40XCIsXG4gICAgXCJwcmV0dGllclwiOiBcIl4zLjYuMlwiLFxuICAgIFwicHJvbXB0c1wiOiBcIl4yLjQuMlwiLFxuICAgIFwicmVhY3RcIjogXCJeMTguMi4wXCIsXG4gICAgXCJyZWFjdC1kb21cIjogXCJeMTguMi4wXCIsXG4gICAgXCJzdG9yeWJvb2tcIjogXCJuZXh0XCIsXG4gICAgXCJ0cy1kZWRlbnRcIjogXCJeMi4yLjBcIixcbiAgICBcInRzdXBcIjogXCJeOC41LjBcIixcbiAgICBcInR5cGVzY3JpcHRcIjogXCJeNS44LjNcIixcbiAgICBcInR5cGVzY3JpcHQtZXNsaW50XCI6IFwiXjguNDQuMVwiLFxuICAgIFwidml0ZVwiOiBcIl43LjAuNVwiLFxuICAgIFwienhcIjogXCJeOC43LjFcIlxuICB9LFxuICBcInBlZXJEZXBlbmRlbmNpZXNcIjoge1xuICAgIFwic3Rvcnlib29rXCI6IFwiKlwiXG4gIH0sXG4gIFwicHVibGlzaENvbmZpZ1wiOiB7XG4gICAgXCJhY2Nlc3NcIjogXCJwdWJsaWNcIlxuICB9LFxuICBcImJ1bmRsZXJcIjoge1xuICAgIFwibWFuYWdlckVudHJpZXNcIjogW1xuICAgICAgXCJzcmMvbWFuYWdlci50c3hcIixcbiAgICAgIFwic3JjL21hbmFnZXItaGVscGVycy50c3hcIlxuICAgIF0sXG4gICAgXCJwcmV2aWV3RW50cmllc1wiOiBbXG4gICAgICBcInNyYy9wcmV2aWV3LnRzXCIsXG4gICAgICBcInNyYy9pbmRleC50c1wiXG4gICAgXSxcbiAgICBcIm5vZGVFbnRyaWVzXCI6IFtcbiAgICAgIFwic3JjL3ByZXNldC50c1wiXG4gICAgXVxuICB9LFxuICBcInN0b3J5Ym9va1wiOiB7XG4gICAgXCJkaXNwbGF5TmFtZVwiOiBcIktvYmJlciBVc2FnZVwiLFxuICAgIFwic3VwcG9ydGVkRnJhbWV3b3Jrc1wiOiBbXG4gICAgICBcInJlYWN0XCIsIFwidnVlXCIsIFwiYW5ndWxhclwiLCBcIndlYi1jb21wb25lbnRzXCIsIFwiZW1iZXJcIiwgXCJodG1sXCIsIFwic3ZlbHRlXCIsIFwicHJlYWN0XCIsIFwicmVhY3QtbmF0aXZlXCJcbiAgICBdLFxuICAgIFwiaWNvblwiOiBcImh0dHBzOi8vdXNlci1pbWFnZXMuZ2l0aHVidXNlcmNvbnRlbnQuY29tLzMyMTczOC82MzUwMTc2My04OGRiZjYwMC1jNGNjLTExZTktOTZjZC05NGFkYWRjMmZkNzIucG5nXCJcbiAgfSxcbiAgXCJwYWNrYWdlTWFuYWdlclwiOiBcInBucG1AMTAuMjIuMCtzaGE1MTIuYmYwNDllZmU5OTViMjhmNTI3ZmQyYjQxYWUwNDc0Y2UyOTE4NmY3ZWRjYjNiZjU0NTA4N2JkNjFmYmJlYmIyYmY3NTM2MmQxMzA3ZmRhMDljMmQyODhlMWU0OTk3ODdhYzEyZDRmY2I2MTdhOTc0NzE4YTYwNTFmMmVlZTc0MWNcIlxufVxuIiwgImNvbnN0IF9faW5qZWN0ZWRfZmlsZW5hbWVfXyA9IFwiQzpcXFxcRGV2ZWxvcG1lbnRcXFxcc3Rvcnlib29rLXBhbmVsLWFkZG9uXFxcXHRzdXAuY29uZmlnLnRzXCI7Y29uc3QgX19pbmplY3RlZF9kaXJuYW1lX18gPSBcIkM6XFxcXERldmVsb3BtZW50XFxcXHN0b3J5Ym9vay1wYW5lbC1hZGRvblwiO2NvbnN0IF9faW5qZWN0ZWRfaW1wb3J0X21ldGFfdXJsX18gPSBcImZpbGU6Ly8vQzovRGV2ZWxvcG1lbnQvc3Rvcnlib29rLXBhbmVsLWFkZG9uL3RzdXAuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnLCB0eXBlIE9wdGlvbnMgfSBmcm9tICd0c3VwJztcblxuY29uc3QgTk9ERV9UQVJHRVQgPSAnbm9kZTIwLjE5JzsgLy8gTWluaW11bSBOb2RlIHZlcnNpb24gc3VwcG9ydGVkIGJ5IFN0b3J5Ym9vayAxMFxuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoYXN5bmMgKCkgPT4ge1xuICAvLyByZWFkaW5nIHRoZSB0aHJlZSB0eXBlcyBvZiBlbnRyaWVzIGZyb20gcGFja2FnZS5qc29uLCB3aGljaCBoYXMgdGhlIGZvbGxvd2luZyBzdHJ1Y3R1cmU6XG4gIC8vIHtcbiAgLy8gIC4uLlxuICAvLyAgIFwiYnVuZGxlclwiOiB7XG4gIC8vICAgICBcIm1hbmFnZXJFbnRyaWVzXCI6IFtcIi4vc3JjL21hbmFnZXIudHNcIl0sXG4gIC8vICAgICBcInByZXZpZXdFbnRyaWVzXCI6IFtcIi4vc3JjL3ByZXZpZXcudHNcIiwgXCIuL3NyYy9pbmRleC50c1wiXVxuICAvLyAgICAgXCJub2RlRW50cmllc1wiOiBbXCIuL3NyYy9wcmVzZXQudHNcIl1cbiAgLy8gICB9XG4gIC8vIH1cbiAgY29uc3QgcGFja2FnZUpzb24gPSAoYXdhaXQgaW1wb3J0KCcuL3BhY2thZ2UuanNvbicsIHsgd2l0aDogeyB0eXBlOiAnanNvbicgfSB9KSkuZGVmYXVsdDtcblxuICBjb25zdCB7XG4gICAgYnVuZGxlcjogeyBtYW5hZ2VyRW50cmllcyA9IFtdLCBwcmV2aWV3RW50cmllcyA9IFtdLCBub2RlRW50cmllcyA9IFtdIH0sXG4gIH0gPSBwYWNrYWdlSnNvbjtcblxuICBjb25zdCBjb21tb25Db25maWc6IE9wdGlvbnMgPSB7XG4gICAgLypcbiAgICAga2VlcCB0aGlzIGxpbmUgY29tbWVudGVkIHVudGlsIGh0dHBzOi8vZ2l0aHViLmNvbS9lZ29pc3QvdHN1cC9pc3N1ZXMvMTI3MCBpcyByZXNvbHZlZFxuICAgICBjbGVhbjogb3B0aW9ucy53YXRjaCA/IGZhbHNlIDogdHJ1ZSxcbiAgICAqL1xuICAgIGNsZWFuOiBmYWxzZSxcbiAgICBmb3JtYXQ6IFsnZXNtJ10sXG4gICAgdHJlZXNoYWtlOiB0cnVlLFxuICAgIHNwbGl0dGluZzogdHJ1ZSxcbiAgICAvKlxuICAgICBUaGUgZm9sbG93aW5nIHBhY2thZ2VzIGFyZSBwcm92aWRlZCBieSBTdG9yeWJvb2sgYW5kIHNob3VsZCBhbHdheXMgYmUgZXh0ZXJuYWxpemVkXG4gICAgIE1lYW5pbmcgdGhleSBzaG91bGRuJ3QgYmUgYnVuZGxlZCB3aXRoIHRoZSBhZGRvbiwgYW5kIHRoZXkgc2hvdWxkbid0IGJlIHJlZ3VsYXIgZGVwZW5kZW5jaWVzIGVpdGhlclxuICAgICovXG4gICAgZXh0ZXJuYWw6IFsncmVhY3QnLCAncmVhY3QtZG9tJywgJ0BzdG9yeWJvb2svaWNvbnMnXSxcbiAgfTtcblxuICBjb25zdCBjb25maWdzOiBPcHRpb25zW10gPSBbXTtcblxuICAvKlxuICAgbWFuYWdlciBlbnRyaWVzIGFyZSBlbnRyaWVzIG1lYW50IHRvIGJlIGxvYWRlZCBpbnRvIHRoZSBtYW5hZ2VyIFVJXG4gICB0aGV5J2xsIGhhdmUgbWFuYWdlci1zcGVjaWZpYyBwYWNrYWdlcyBleHRlcm5hbGl6ZWQgYW5kIHRoZXkgd29uJ3QgYmUgdXNhYmxlIGluIG5vZGVcbiAgIHRoZXkgd29uJ3QgaGF2ZSB0eXBlcyBnZW5lcmF0ZWQgZm9yIHRoZW0gYXMgdGhleSdyZSB1c3VhbGx5IGxvYWRlZCBhdXRvbWF0aWNhbGx5IGJ5IFN0b3J5Ym9va1xuICAqL1xuICBpZiAobWFuYWdlckVudHJpZXMubGVuZ3RoKSB7XG4gICAgY29uZmlncy5wdXNoKHtcbiAgICAgIC4uLmNvbW1vbkNvbmZpZyxcbiAgICAgIGVudHJ5OiBtYW5hZ2VyRW50cmllcyxcbiAgICAgIHBsYXRmb3JtOiAnYnJvd3NlcicsXG4gICAgICB0YXJnZXQ6ICdlc25leHQnLCAvLyB3ZSBjYW4gdXNlIGVzbmV4dCBmb3IgbWFuYWdlciBlbnRyaWVzIHNpbmNlIFN0b3J5Ym9vayB3aWxsIGJ1bmRsZSB0aGUgYWRkb24ncyBtYW5hZ2VyIGVudHJpZXMgYWdhaW4gYW55d2F5XG4gICAgfSk7XG4gIH1cblxuICAvKlxuICAgcHJldmlldyBlbnRyaWVzIGFyZSBlbnRyaWVzIG1lYW50IHRvIGJlIGxvYWRlZCBpbnRvIHRoZSBwcmV2aWV3IGlmcmFtZVxuICAgdGhleSdsbCBoYXZlIHByZXZpZXctc3BlY2lmaWMgcGFja2FnZXMgZXh0ZXJuYWxpemVkIGFuZCB0aGV5IHdvbid0IGJlIHVzYWJsZSBpbiBub2RlXG4gICB0aGV5J2xsIGhhdmUgdHlwZXMgZ2VuZXJhdGVkIGZvciB0aGVtIHNvIHRoZXkgY2FuIGJlIGltcG9ydGVkIGJ5IHVzZXJzIHdoZW4gc2V0dGluZyB1cCBQb3J0YWJsZSBTdG9yaWVzIG9yIHVzaW5nIENTRiBmYWN0b3JpZXNcbiAgKi9cbiAgaWYgKHByZXZpZXdFbnRyaWVzLmxlbmd0aCkge1xuICAgIGNvbmZpZ3MucHVzaCh7XG4gICAgICAuLi5jb21tb25Db25maWcsXG4gICAgICBlbnRyeTogcHJldmlld0VudHJpZXMsXG4gICAgICBwbGF0Zm9ybTogJ2Jyb3dzZXInLFxuICAgICAgdGFyZ2V0OiAnZXNuZXh0JywgLy8gd2UgY2FuIHVzZSBlc25leHQgZm9yIHByZXZpZXcgZW50cmllcyBzaW5jZSB0aGUgYnVpbGRlcnMgd2lsbCBidW5kbGUgdGhlIGFkZG9uJ3MgcHJldmlldyBlbnRyaWVzIGFnYWluIGFueXdheVxuICAgICAgZHRzOiB0cnVlLFxuICAgIH0pO1xuICB9XG5cbiAgLypcbiAgIG5vZGUgZW50cmllcyBhcmUgZW50cmllcyBtZWFudCB0byBiZSB1c2VkIGluIG5vZGUtb25seVxuICAgdGhpcyBpcyB1c2VmdWwgZm9yIHByZXNldHMsIHdoaWNoIGFyZSBsb2FkZWQgYnkgU3Rvcnlib29rIHdoZW4gc2V0dGluZyB1cCBjb25maWd1cmF0aW9uc1xuICAgdGhleSB3b24ndCBoYXZlIHR5cGVzIGdlbmVyYXRlZCBmb3IgdGhlbSBhcyB0aGV5J3JlIHVzdWFsbHkgbG9hZGVkIGF1dG9tYXRpY2FsbHkgYnkgU3Rvcnlib29rXG4gICovXG4gIGlmIChub2RlRW50cmllcy5sZW5ndGgpIHtcbiAgICBjb25maWdzLnB1c2goe1xuICAgICAgLi4uY29tbW9uQ29uZmlnLFxuICAgICAgZW50cnk6IG5vZGVFbnRyaWVzLFxuICAgICAgcGxhdGZvcm06ICdub2RlJyxcbiAgICAgIHRhcmdldDogTk9ERV9UQVJHRVQsXG4gICAgfSk7XG4gIH1cblxuICByZXR1cm4gY29uZmlncztcbn0pO1xuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsTUFDRSxNQUFRO0FBQUEsTUFDUixTQUFXO0FBQUEsTUFDWCxhQUFlO0FBQUEsTUFDZixVQUFZO0FBQUEsUUFDVjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFlBQWM7QUFBQSxRQUNaLE1BQVE7QUFBQSxRQUNSLEtBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxTQUFXO0FBQUEsTUFDWCxRQUFVO0FBQUEsTUFDVixNQUFRO0FBQUEsTUFDUixTQUFXO0FBQUEsUUFDVCxLQUFLO0FBQUEsVUFDSCxPQUFTO0FBQUEsVUFDVCxTQUFXO0FBQUEsUUFDYjtBQUFBLFFBQ0EsYUFBYTtBQUFBLFVBQ1gsT0FBUztBQUFBLFVBQ1QsU0FBVztBQUFBLFFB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
