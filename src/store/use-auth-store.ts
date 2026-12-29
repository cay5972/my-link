"use client";

import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { deleteField, doc, serverTimestamp, setDoc } from "firebase/firestore";
import { toast } from "sonner";
import { create } from "zustand";
import { auth, db, googleProvider } from "@/lib/firebase";
import { useLinkStore } from "@/store/use-link-store";

interface AuthStoreState {
  user: User | null;
  isAuthReady: boolean;
  isAuthPending: boolean;
  authError: string | null;
  initAuthListener: () => () => void;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  clearAuthError: () => void;
}

function getFirebaseAuthErrorMessage(error: unknown): string {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String((error as { code?: unknown }).code)
      : "";

  switch (code) {
    case "auth/popup-blocked":
      return "브라우저에서 로그인 팝업이 차단되었습니다. 팝업 차단을 해제해 주세요.";
    case "auth/cancelled-popup-request":
      return "로그인 요청이 취소되었습니다. 다시 시도해 주세요.";
    case "auth/network-request-failed":
      return "네트워크 연결을 확인한 뒤 다시 시도해 주세요.";
    case "auth/unauthorized-domain":
      return "현재 도메인에서는 Google 로그인이 허용되지 않았습니다.";
    default:
      return "로그인 처리 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.";
  }
}

function isUserClosedPopup(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as { code?: unknown }).code === "auth/popup-closed-by-user"
  );
}

/**
 * 공개 프로필(`users/{uid}`)과 비공개 계정 정보(`users/{uid}/private/account`)를 분리해 저장합니다.
 * - `users/{uid}`: displayName, photoURL, updatedAt (기존 email 필드가 있다면 deleteField로 제거)
 * - `users/{uid}/private/account`: email, updatedAt
 */
async function syncUserProfile(firebaseUser: User): Promise<void> {
  const displayName =
    firebaseUser.email?.split("@")[0] || firebaseUser.displayName || "사용자";

  await Promise.all([
    setDoc(
      doc(db, "users", firebaseUser.uid),
      {
        displayName,
        photoURL: firebaseUser.photoURL ?? null,
        email: deleteField(),
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    ),
    setDoc(
      doc(db, "users", firebaseUser.uid, "private", "account"),
      {
        email: firebaseUser.email ?? "",
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    ),
  ]);
}

/**
 * Firebase Auth 상태 스토어
 * - onAuthStateChanged로 로그인 상태를 감지하고 링크 스토어(userId)와 동기화합니다.
 * - 로그인 시 Firestore `users/{user.uid}` 문서에 프로필 필드를 병합 저장합니다.
 */
export const useAuthStore = create<AuthStoreState>((set, get) => ({
  user: null,
  isAuthReady: false,
  isAuthPending: false,
  authError: null,

  initAuthListener: () => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      set({
        user: firebaseUser,
        isAuthReady: true,
        isAuthPending: false,
      });
      useLinkStore.getState().setUserId(firebaseUser?.uid ?? null);

      if (firebaseUser) {
        void syncUserProfile(firebaseUser).catch((error) => {
          console.error("Failed to sync user profile:", error);
        });
      }
    });

    return unsubscribe;
  },

  signInWithGoogle: async () => {
    if (get().isAuthPending) {
      return;
    }

    set({ isAuthPending: true, authError: null });
    try {
      await signInWithPopup(auth, googleProvider);
      set({ isAuthPending: false, authError: null });
    } catch (error) {
      if (isUserClosedPopup(error)) {
        set({ isAuthPending: false, authError: null });
        return;
      }

      const message = getFirebaseAuthErrorMessage(error);
      set({
        isAuthPending: false,
        authError: message,
      });
      toast.error(message);
    }
  },

  signOutUser: async () => {
    if (get().isAuthPending) {
      return;
    }

    set({ isAuthPending: true, authError: null });
    try {
      await signOut(auth);
      set({ isAuthPending: false, authError: null });
      toast.success("로그아웃되었습니다.");
    } catch {
      const message = "로그아웃 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.";
      set({
        isAuthPending: false,
        authError: message,
      });
      toast.error(message);
    }
  },

  clearAuthError: () => set({ authError: null }),
}));
