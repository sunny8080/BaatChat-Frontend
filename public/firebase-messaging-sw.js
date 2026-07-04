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
  // payload - notification data sent from FCM
  const data = payload.data;

  // this data will be helpful when user clicks on notification
  const notificationData = {
    body: data.body || '',
    icon: './bc-logo.png',
    data,
  };

  if (data.type === 'CHAT_MESSAGE') {
    // when notification is for chats
    notificationData.icon = data.avatarUrl || './bc-logo.png';
    notificationData.tag = data.chatId;
    notificationData.renotify = true;
    if (data.thumbnailUrl) {
      notificationData.image = data.thumbnailUrl;
    }
  } else {
    notificationData.icon = './bc-logo.png';
  }
  self.registration.showNotification(data.title, notificationData);
});

// add event listener when user clicks on notification
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const data = event.notification.data;

  // stop the service worker from die, till all promises are completed
  event.waitUntil(
    clients
      .matchAll({
        type: 'window',
        includeUncontrolled: true,
      })
      .then((clientList) => {
        // client list contains all tabs having our site in that tab
        for (const client of clientList) {
          if ('focus' in client) {
            // make existing client tab focus and trigger NOTIFICATION_CLICK event to client (react)
            return client.focus().then(() => {
              client.postMessage({
                type: 'NOTIFICATION_CLICK',
                notification: data,
              });
            });
          }
        }

        // if there is no tab having our site url
        if (data.type === 'CHAT_MESSAGE') {
          return clients.openWindow(`/chat?cid=${data.chatId}`);
        } else {
          return clients.openWindow(`/chat`);
        }
      }),
  );
});
