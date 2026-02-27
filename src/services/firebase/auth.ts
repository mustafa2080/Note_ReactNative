import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  updateProfile,
  User as FirebaseUser,
} from 'firebase/auth';
import { auth } from './config';
import { User } from '../../types';

export const authService = {
  register: async (email: string, password: string, displayName: string): Promise<User> => {
    const credential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(credential.user, { displayName });
    return mapFirebaseUser(credential.user);
  },

  login: async (email: string, password: string): Promise<User> => {
    const credential = await signInWithEmailAndPassword(auth, email, password);
    return mapFirebaseUser(credential.user);
  },

  signOut: async (): Promise<void> => {
    await firebaseSignOut(auth);
  },

  onAuthStateChanged: (callback: (user: User | null) => void) => {
    return onAuthStateChanged(auth, (firebaseUser) => {
      callback(firebaseUser ? mapFirebaseUser(firebaseUser) : null);
    });
  },

  getCurrentUser: (): User | null => {
    const user = auth.currentUser;
    return user ? mapFirebaseUser(user) : null;
  },
};

const mapFirebaseUser = (user: FirebaseUser): User => ({
  uid: user.uid,
  email: user.email ?? '',
  displayName: user.displayName ?? undefined,
  photoURL: user.photoURL ?? undefined,
});
