let historyList = document.getElementById("history");

function updateGesture(text) {
  document.getElementById("gesture").innerHTML = text;

  let item = document.createElement("li");
  item.textContent = text;

  historyList.prepend(item);

  speak(text);
}

// Clear History
document.getElementById("clearBtn").addEventListener("click", function () {
  historyList.innerHTML = "";
});

// Service Worker
// if ("serviceWorker" in navigator) {
//     navigator.serviceWorker
//         .register("sw.js")
//         .then(() => console.log("Service Worker Registered"))
//         .catch(err => console.log(err));
// }