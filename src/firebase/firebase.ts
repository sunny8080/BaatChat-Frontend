import { initializeApp } from 'firebase/app';
import { getMessaging, register, onRegistered, onUnregistered } from 'firebase/messaging';
import { registerNotification, unRegisterNotification } from '../services/usersServices';

// Firebase configuration, these values are intended to be available in public
const firebaseConfig = {
  apiKey: 'AIzaSyAAbEEBv-m0WdiZYh6w1ePJQyzZqOXhSD8',
  authDomain: 'baatchat-2ed8c.firebaseapp.com',
  projectId: 'baatchat-2ed8c',
  storageBucket: 'baatchat-2ed8c.firebasestorage.app',
  messagingSenderId: '1092084891659',
  appId: '1:1092084891659:web:1c8403c41b3838ed95870e',
  measurementId: 'G-JFN9ME3WB7',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Cloud Messaging and get a reference to the service
const messaging = getMessaging(app);

// this function will be called when FID (Firebase installation id ) changes, or register() is triggered manually
onRegistered(messaging, async (installationId) => {
  // console.log('Registered installation ID:', installationId);

  // Send the Firebase Installation ID to server and update the UI if needed.
  if (localStorage.getItem('notification_fid') !== installationId) {
    // we have to save it to localStorage to avoid extra api calls and remove fid while logout
    localStorage.setItem('notification_fid', installationId);
    await registerNotification({ fid: installationId });
  }
});

onUnregistered(messaging, async (installationId) => {
  // console.log('Unregistered installation ID:', installationId);
  localStorage.removeItem('notification_fid');

  // Send the Firebase Installation ID to server and unregister this device fid
  await unRegisterNotification({ fid: installationId });
});

// when notification permission is granted
const onPermissionGranted = async () => {
  try {
    // vapid key is also for public use, browser needs this
    await register(messaging, {
      vapidKey:
        'BDudUjo1xpEw4ijhMXc9O8awJtbwEbrY5IWRoNWIE3kHn2G_NajmtkKP_ZChmWxlkqCMpJCarCkXRQjNUcsMw-0',
    });
  } catch (error) {
    console.error('An error occurred while registering', error);
  }
};

/**
 * Requests browser notification permission and registers the Firebase Messaging
 * installation when permission is granted.
 */
export const requestNotificationPermission = async () => {
  if (Notification.permission === 'granted') {
    onPermissionGranted();
    return;
  }

  if (Notification.permission === 'denied') {
    return;
  }

  const permission = await Notification.requestPermission();
  if (permission === 'granted') {
    onPermissionGranted();
  } else {
    // permission is denied or closed
    // console.log('Notification permission denied');
  }
};
