import { initializeApp, getApps, getApp } from "firebase/app";
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export function getFirebaseStorage() {
  return getStorage(getFirebaseApp());
}

export const ALLOWED_FILE_TYPES = [
  "application/pdf",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
];

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export const MAX_FILE_SIZE = 20 * 1024 * 1024;

export function validateResourceFile(file: File) {
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    throw new Error("Only PDF, PPT, and PPTX files are allowed.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Files must be 20MB or smaller.");
  }
}

export function validateImageFile(file: File) {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    throw new Error("Only JPG, PNG, WEBP, and GIF images are allowed.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Images must be 20MB or smaller.");
  }
}

export async function uploadLearningResource(
  file: File,
  path: string,
  onProgress?: (progress: number) => void,
) {
  validateResourceFile(file);
  const storage = getFirebaseStorage();
  const storageRef = ref(storage, path);
  const task = uploadBytesResumable(storageRef, file, {
    contentType: file.type,
    cacheControl: "public, max-age=3600",
  });

  return await new Promise<string>((resolve, reject) => {
    task.on(
      "state_changed",
      (snapshot) => {
        if (!onProgress) {
          return;
        }

        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        onProgress(Math.round(progress));
      },
      reject,
      async () => {
        resolve(await getDownloadURL(task.snapshot.ref));
      },
    );
  });
}

export async function uploadNewsImage(file: File, path: string, onProgress?: (progress: number) => void) {
  validateImageFile(file);
  const storage = getFirebaseStorage();
  const storageRef = ref(storage, path);
  const task = uploadBytesResumable(storageRef, file, {
    contentType: file.type,
    cacheControl: "public, max-age=3600",
  });

  return await new Promise<string>((resolve, reject) => {
    task.on(
      "state_changed",
      (snapshot) => {
        if (!onProgress) return;
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        onProgress(Math.round(progress));
      },
      reject,
      async () => {
        resolve(await getDownloadURL(task.snapshot.ref));
      },
    );
  });
}
