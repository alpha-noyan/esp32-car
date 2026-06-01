import React, { useRef, useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function Home() {
  const ws = useRef(null);
  const intervalRef = useRef(null);

  const [status, setStatus] = useState("Disconnected");

  const ESP_WS = "ws://192.168.4.1:8080";

  // CONNECT
  const connect = () => {
    setStatus("Connecting to ESP32...");

    ws.current = new WebSocket(ESP_WS);

    ws.current.onopen = () => {
      setStatus("Connected to ESP32 ✅");
      console.log("Connected");
    };

    ws.current.onmessage = (msg) => {
      console.log("ESP32:", msg.data);
    };

    ws.current.onerror = () => {
      setStatus("Connection Error ❌");
    };

    ws.current.onclose = () => {
      setStatus("Disconnected ❌");
    };
  };

  // SEND COMMAND
  const sendCommand = (cmd) => {
    if (ws.current && ws.current.readyState === 1) {
      ws.current.send(cmd);
    }
  };

  // HOLD MOVE
  const startMoving = (cmd) => {
    sendCommand(cmd);

    intervalRef.current = setInterval(() => {
      sendCommand(cmd);
    }, 120);
  };

  // STOP MOVE
  const stopMoving = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    sendCommand("S");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ESP32 Car Controller</Text>

      {/* STATUS DISPLAY */}
      <Text style={styles.status}>{status}</Text>

      {/* CONNECT BUTTON */}
      <Pressable style={styles.connectBtn} onPress={connect}>
        <Text style={styles.connectText}>Connect ESP32</Text>
      </Pressable>

      {/* FORWARD */}
      <Pressable
        style={styles.btn}
        onPressIn={() => startMoving("F")}
        onPressOut={stopMoving}
      >
        <Text>Forward</Text>
      </Pressable>

      {/* CONTROLS */}
      <View style={styles.row}>
        <Pressable
          style={styles.btn}
          onPressIn={() => startMoving("L")}
          onPressOut={stopMoving}
        >
          <Text>Left</Text>
        </Pressable>

        <Pressable
          style={styles.btn}
          onPress={() => sendCommand("S")}
        >
          <Text>Stop</Text>
        </Pressable>

        <Pressable
          style={styles.btn}
          onPressIn={() => startMoving("R")}
          onPressOut={stopMoving}
        >
          <Text>Right</Text>
        </Pressable>
      </View>

      {/* BACKWARD */}
      <Pressable
        style={styles.btn}
        onPressIn={() => startMoving("B")}
        onPressOut={stopMoving}
      >
        <Text>Backward</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  status: {
    marginBottom: 20,
    fontSize: 16,
    fontWeight: "600",
  },
  connectBtn: {
    backgroundColor: "green",
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  connectText: {
    color: "#fff",
    fontWeight: "bold",
  },
  row: {
    flexDirection: "row",
    marginVertical: 10,
  },
  btn: {
    backgroundColor: "#ddd",
    padding: 18,
    margin: 6,
    borderRadius: 10,
    minWidth: 80,
    alignItems: "center",
  },
});