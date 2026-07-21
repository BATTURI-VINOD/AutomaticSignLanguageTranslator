let historyList = document.getElementById("history");

function updateGesture(text) {
  // Update latest gesture
  document.getElementById("gesture").innerHTML = text;

  // Add to history
  let item = document.createElement("li");

  item.innerHTML = text;

  historyList.prepend(item);

  // Speak the text
  speak(text);
}
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("sw.js")
    .then(() => console.log("Service Worker Registered"))
    .catch((err) => console.log(err));
}
