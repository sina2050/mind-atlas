import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.mindatlas.guide",
  appName: "Mind Atlas",
  webDir: "android-www",
  android: {
    allowMixedContent: false,
    backgroundColor: "#0c0d10",
  },
};

export default config;
