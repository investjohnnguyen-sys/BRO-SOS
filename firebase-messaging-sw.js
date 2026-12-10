importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
// Dán lại firebaseConfig của dự án bro-a vào đây (giống trong index.html)
firebase.initializeApp({ apiKey: "AIzaSyDNm3Pqg8BYXja6F-Us7hX6GHp-1IKagG8", authDomain: "bro-sos.firebaseapp.com", projectId: "bro-sos", storageBucket: "bro-sos.firebasestorage.app", messagingSenderId: "481449227568", appId: "1:481449227568:web:a964e930da7d886d8f44f5" });
firebase.messaging();
