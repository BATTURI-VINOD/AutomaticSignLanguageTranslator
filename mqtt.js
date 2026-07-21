// MQTT Configuration
const broker = "wss://broker.hivemq.com:8884/mqtt";
const topic = "Krishna";

// Connect to Broker
const client = mqtt.connect(broker);

// Connection Successful
client.on("connect", () => {
  console.log("Connected to MQTT");

  document.getElementById("status").innerHTML = "🟢 Connected";
  document.getElementById("status").style.color = "green";

  client.subscribe(topic);
});

// Message Received
client.on("message", (topic, message) => {
  let text = message.toString();

  updateGesture(text);
});

// Connection Lost
client.on("close", () => {
  document.getElementById("status").innerHTML = "🔴 Disconnected";
  document.getElementById("status").style.color = "red";
});

// Error
client.on("error", (err) => {
  console.log(err);
});
