import React, { useState, useRef } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function Home() {
  const [status, setStatus] = useState("Ready");

  const ESP_IP = "192.168.4.1";
  const PORT = 8080;

  const intervalRef = useRef(null);

  const sendCommand = async (cmd) => {
    try {
      fetch(`http://${ESP_IP}:${PORT}/${cmd}`)
        .then(() => setStatus("Sent: " + cmd))
        .catch(() => setStatus("Connection failed"));
    } catch (e) {
      setStatus("Error");
    }
  };

  // Start continuous movement
  const startMoving = (cmd) => {
    console.log("Starting: " + cmd);
    sendCommand(cmd); // immediate first command

    intervalRef.current = setInterval(() => {
      sendCommand(cmd);
    }, 150); // adjust speed (100–300ms is good)
  };

  // Stop movement
  const stopMoving = () => {
    console.log("Stopping");
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    sendCommand("S");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ESP32 Car Controller</Text>
      <Text style={styles.status}>{status}</Text>

      {/* Forward */}
      <Pressable
        style={styles.btn}
        onPressIn={() => startMoving("F")}
        onPressOut={stopMoving}
      >
        <Text>Forward</Text>
      </Pressable>

      {/* Middle row */}
      <View style={styles.row}>
        <Pressable
          style={styles.btn}
          onPressIn={() => startMoving("L")}
          onPressOut={stopMoving}
        >
          <Text>Left</Text>
        </Pressable>

        <Pressable style={styles.btn} onPressIn={() => stopMoving()} onPressOut={() => {}}>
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

      {/* Backward */}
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