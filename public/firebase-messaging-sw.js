// firebase service worker
importScripts('https://www.gstatic.com/firebasejs/12.15.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/12.15.0/firebase-messaging-compat.js');

// firebase config, all values are public values
const firebaseConfig = {
  apiKey: 'AIzaSyAAbEEBv-m0WdiZYh6w1ePJQyzZqOXhSD8',
  authDomain: 'baatchat-2ed8c.firebaseapp.com',
  projectId: 'baatchat-2ed8c',
  storageBucket: 'baatchat-2ed8c.firebasestorage.app',
  messagingSenderId: '1092084891659',
  appId: '1:1092084891659:web:1c8403c41b3838ed95870e',
  measurementId: 'G-JFN9ME3WB7',
};

// initialize firebase
firebase.initializeApp(firebaseConfig);

// create fcm messaging instance, it listens for incoming push messages
const messaging = firebase.messaging();

// customize notification, this is needed only when we have to customize our notification
// this will be called when push notification received and app is in background (closed or not running or not focused)
// for push notification to be appeared, notification should be enabled from site setting and also from os settings
messaging.onBackgroundMessage((payload) => {
  console.log(payload);
  // payload - notification data sent from FCM

  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: './images/auth.png',
  });
});
