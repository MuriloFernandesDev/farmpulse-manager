import { Platform } from "react-native";
import { NativeWindStyleSheet } from "nativewind";

import NativeApp from "./src/native/NativeApp";

NativeWindStyleSheet.setOutput({ default: "native" });

export default function App() {
  if (Platform.OS === "web") {
    const WebApp = require("./src/WebApp").default;
    return <WebApp />;
  }

  return <NativeApp />;
}
