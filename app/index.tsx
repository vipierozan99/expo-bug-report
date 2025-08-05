import Recorder from "@/components/Recorder";
import { View } from "react-native";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Recorder onDone={console.log} />
    </View>
  );
}
