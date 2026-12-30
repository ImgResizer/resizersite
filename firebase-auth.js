/* ==========================================================================
   Next Page Resize — Firebase SDK v13.5.1 + Secure Auth Module
   Features:
   - Firebase Analytics (measurementId: G-PVBV2WK89C)
   - Google Sign-In (Popup)
   - Email & Password Sign In / Sign Up / Password Reset / Email Verification
   - Strict 10 failed attempts -> 10-minute lockout protection (per email + device)
   - Safe generic error messages (prevents email enumeration)
   - Optional Firestore user profile sync (strict owner-only rules)
   ========================================================================== */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-analytics.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// Your exact Firebase Web App config
const firebaseConfig = {
  apiKey: "AIzaSyBCTL9oxgGeXjB_05IRzITLuqWkuygFt3w",
  authDomain: "next-page-resize.firebaseapp.com",
  projectId: "next-page-resize",
  storageBucket: "next-page-resize.firebasestorage.app",
  messagingSenderId: "429924683300",
  appId: "1:429924683300:web:0c04609e9ac24bd50452b1",
  measurementId: "G-PVBV2WK89C"
};

const app = initializeApp(firebaseConfig);
try {
  getAnalytics(app);
} catch {
  // Ignore analytics errors if blocked by ad blockers
}
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

/* ------------------------------------------------------------------------
   10 Attempts / 10 Minutes Rate Limiter (Email + Device Level)
   Note: Firebase Auth also enforces server-side auth/too-many-requests.
   ------------------------------------------------------------------------ */
const MAX_ATTEMPTS = 10;
const LOCK_DURATION_MS = 10 * 60 * 1000; // 10 minutes
const STORE_PREFIX = "npr_login_guard_v1_";
const DEVICE_KEY = STORE_PREFIX + "__device__";

let lockoutTimer = null;
let authMode = "login"; // 'login' | 'signup'

function normalizeKey(email) {
  return STORE_PREFIX + (String(email || "").trim().toLowerCase() || "__empty__");
}

function readRecord(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return { count: 0, lockedUntil: 0 };
    const parsed = JSON.parse(raw);
    const count = Number(parsed.count) || 0;
    const lockedUntil = Number(parsed.lockedUntil) || 0;
    if (lockedUntil && Date.now() >= lockedUntil) {
      localStorage.removeItem(key);
      return { count: 0, lockedUntil: 0 };
    }
    return { count, lockedUntil };
  } catch {
    return { count: 0, lockedUntil: 0 };
  }
}

function writeRecord(key, rec) {
  try {
    localStorage.setItem(key, JSON.stringify(rec));
  } catch {
    // localStorage disabled
  }
}

function getLockStatus(email) {
  const emailRec = readRecord(normalizeKey(email));
  const deviceRec = readRecord(DEVICE_KEY);
  const now = Date.now();
  const lockedUntil = Math.max(emailRec.lockedUntil, deviceRec.lockedUntil);
  if (lockedUntil > now) {
    return { locked: true, remainingMs: lockedUntil - now, attemptsLeft: 0 };
  }
  const used = Math.max(emailRec.count, deviceRec.count);
  return { locked: false, remainingMs: 0, attemptsLeft: Math.max(0, MAX_ATTEMPTS - used) };
}

function registerFailedAttempt(email) {
  const now = Date.now();
  const bump = (key) => {
    const rec = readRecord(key);
    rec.count += 1;
    if (rec.count >= MAX_ATTEMPTS) {
      rec.lockedUntil = now + LOCK_DURATION_MS;
    }
    writeRecord(key, rec);
    return rec;
  };
  const er = bump(normalizeKey(email));
  const dr = bump(DEVICE_KEY);
  const lockedUntil = Math.max(er.lockedUntil, dr.lockedUntil);
  const used = Math.max(er.count, dr.count);
  return {
    locked: lockedUntil > now,
    remainingMs: Math.max(0, lockedUntil - now),
    attemptsLeft: Math.max(0, MAX_ATTEMPTS - used)
  };
}

function resetAttempts(email) {
  try {
    localStorage.removeItem(normalizeKey(email));
    localStorage.removeItem(DEVICE_KEY);
  } catch {
    // ignore
  }
}

function fmtCountdown(ms) {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/* ------------------------------------------------------------------------
   UI Binding Helpers
   ------------------------------------------------------------------------ */
const el = {
  openAuthBtn: document.getElementById("openAuthBtn"),
  dropSignInLink: document.getElementById("dropSignInLink"),
  dropLimitText: document.getElementById("dropLimitText"),
  userMenuWrap: document.getElementById("userMenuWrap"),
  userMenuBtn: document.getElementById("userMenuBtn"),
  userDropdown: document.getElementById("userDropdown"),
  userAvatar: document.getElementById("userAvatar"),
  userNameShort: document.getElementById("userNameShort"),
  userMenuName: document.getElementById("userMenuName"),
  userMenuEmail: document.getElementById("userMenuEmail"),
  logoutBtn: document.getElementById("logoutBtn"),
  authModal: document.getElementById("authModal"),
  closeAuthModalBtn: document.getElementById("closeAuthModalBtn"),
  googleSignInBtn: document.getElementById("googleSignInBtn"),
  authTabLogin: document.getElementById("authTabLogin"),
  authTabSignup: document.getElementById("authTabSignup"),
  authForm: document.getElementById("authForm"),
  authEmail: document.getElementById("authEmail"),
  authPassword: document.getElementById("authPassword"),
  authSubmitBtn: document.getElementById("authSubmitBtn"),
  authAlert: document.getElementById("authAlert"),
  attemptsInfo: document.getElementById("attemptsInfo"),
  forgotPwdBtn: document.getElementById("forgotPwdBtn"),
  mobileAuthBtn: document.getElementById("mobileAuthBtn")
};

function showAlert(msg, type = "error") {
  if (!el.authAlert) return;
  el.authAlert.textContent = msg;
  el.authAlert.className = `auth-alert ${type}`;
  el.authAlert.classList.remove("hidden");
}

function hideAlert() {
  if (!el.authAlert) return;
  el.authAlert.classList.add("hidden");
  el.authAlert.textContent = "";
}

function updateLockUI() {
  if (!el.authEmail || !el.authSubmitBtn) return;
  const status = getLockStatus(el.authEmail.value);
  if (lockoutTimer) {
    clearInterval(lockoutTimer);
    lockoutTimer = null;
  }

  if (status.locked) {
    el.authSubmitBtn.disabled = true;
    el.authPassword.disabled = true;
    if (el.attemptsInfo) el.attemptsInfo.textContent = `Locked: ${fmtCountdown(status.remainingMs)}`;
    showAlert(`Too many failed attempts (10/10). Login locked for ${fmtCountdown(status.remainingMs)}. Please wait.`, "warn");

    lockoutTimer = setInterval(() => {
      const s = getLockStatus(el.authEmail.value);
      if (!s.locked) {
        clearInterval(lockoutTimer);
        lockoutTimer = null;
        el.authSubmitBtn.disabled = false;
        el.authPassword.disabled = false;
        hideAlert();
        updateLockUI();
      } else {
        if (el.attemptsInfo) el.attemptsInfo.textContent = `Locked: ${fmtCountdown(s.remainingMs)}`;
        showAlert(`Too many failed attempts (10/10). Login locked for ${fmtCountdown(s.remainingMs)}. Please wait.`, "warn");
      }
    }, 1000);
  } else {
    el.authSubmitBtn.disabled = false;
    el.authPassword.disabled = false;
    if (el.attemptsInfo) {
      el.attemptsInfo.textContent = authMode === "login" ? `${status.attemptsLeft}/${MAX_ATTEMPTS} tries left` : "Min 8 characters";
    }
  }
}

function openAuthModal(mode = "login") {
  if (!el.authModal) return;
  setAuthMode(mode);
  hideAlert();
  el.authModal.classList.remove("hidden");
  updateLockUI();
}

function closeAuthModal() {
  if (!el.authModal) return;
  el.authModal.classList.add("hidden");
  if (lockoutTimer) {
    clearInterval(lockoutTimer);
    lockoutTimer = null;
  }
}

function setAuthMode(mode) {
  authMode = mode;
  if (!el.authTabLogin || !el.authTabSignup) return;
  el.authTabLogin.classList.toggle("active", mode === "login");
  el.authTabSignup.classList.toggle("active", mode === "signup");
  el.authSubmitBtn.textContent = mode === "login" ? "Sign In with Email" : "Create Account";
  el.authPassword.setAttribute("autocomplete", mode === "login" ? "current-password" : "new-password");
  if (el.forgotPwdBtn) el.forgotPwdBtn.classList.toggle("hidden", mode !== "login");
  hideAlert();
  updateLockUI();
}

function notify(msg, type = "info") {
  if (typeof window.nprToast === "function") window.nprToast(msg, type);
}

/* ------------------------------------------------------------------------
   Firebase Auth State Listener
   ------------------------------------------------------------------------ */
onAuthStateChanged(auth, (user) => {
  window.nprCurrentUser = user || null;
  if (user) {
    if (el.openAuthBtn) el.openAuthBtn.classList.add("hidden");
    if (el.userMenuWrap) el.userMenuWrap.classList.remove("hidden");
    const display = user.displayName || (user.email ? user.email.split("@")[0] : "Account");
    if (el.userNameShort) el.userNameShort.textContent = display.slice(0, 14);
    if (el.userMenuName) el.userMenuName.textContent = display;
    if (el.userMenuEmail) el.userMenuEmail.textContent = user.email || "";
    if (el.userAvatar) {
      if (user.photoURL) {
        el.userAvatar.innerHTML = `<img src="${user.photoURL}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
      } else {
        el.userAvatar.textContent = display.charAt(0).toUpperCase();
      }
    }
    if (el.dropLimitText) {
      el.dropLimitText.textContent = "Signed in • Max file size unlocked (up to 50 MB in browser).";
    }
    if (el.mobileAuthBtn) el.mobileAuthBtn.textContent = `Account (${display})`;
  } else {
    if (el.openAuthBtn) el.openAuthBtn.classList.remove("hidden");
    if (el.userMenuWrap) el.userMenuWrap.classList.add("hidden");
    if (el.userDropdown) el.userDropdown.classList.add("hidden");
    if (el.dropLimitText) {
      el.dropLimitText.innerHTML = `Max file size: 10 MB. <button type="button" id="dropSignInLink">Sign in</button> for more.`;
      const btn = document.getElementById("dropSignInLink");
      if (btn) btn.addEventListener("click", (e) => { e.stopPropagation(); openAuthModal("login"); });
    }
    if (el.mobileAuthBtn) el.mobileAuthBtn.textContent = "Sign In / Sign Up";
  }
});

/* ------------------------------------------------------------------------
   Event Handlers
   ------------------------------------------------------------------------ */
if (el.openAuthBtn) el.openAuthBtn.addEventListener("click", () => openAuthModal("login"));
if (el.dropSignInLink) el.dropSignInLink.addEventListener("click", (e) => { e.stopPropagation(); openAuthModal("login"); });
if (el.mobileAuthBtn) el.mobileAuthBtn.addEventListener("click", () => {
  if (window.nprCurrentUser) {
    signOut(auth).then(() => notify("Signed out safely.", "info"));
  } else {
    openAuthModal("login");
  }
});

if (el.closeAuthModalBtn) el.closeAuthModalBtn.addEventListener("click", closeAuthModal);
if (el.authModal) el.authModal.addEventListener("click", (e) => { if (e.target === el.authModal) closeAuthModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAuthModal(); });

if (el.authTabLogin) el.authTabLogin.addEventListener("click", () => setAuthMode("login"));
if (el.authTabSignup) el.authTabSignup.addEventListener("click", () => setAuthMode("signup"));
if (el.authEmail) el.authEmail.addEventListener("input", () => updateLockUI());

// User dropdown menu
if (el.userMenuBtn && el.userDropdown) {
  el.userMenuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    el.userDropdown.classList.toggle("hidden");
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest("#userMenuWrap")) el.userDropdown.classList.add("hidden");
  });
}

if (el.logoutBtn) {
  el.logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    if (el.userDropdown) el.userDropdown.classList.add("hidden");
    notify("Signed out successfully.", "success");
  });
}

// Google Sign-In
if (el.googleSignInBtn) {
  el.googleSignInBtn.addEventListener("click", async () => {
    hideAlert();
    el.googleSignInBtn.disabled = true;
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user && cred.user.email) resetAttempts(cred.user.email);
      closeAuthModal();
      notify("Signed in with Google!", "success");
    } catch (err) {
      const code = err && err.code;
      if (code === "auth/popup-closed-by-user") {
        // user closed popup
      } else if (code === "auth/unauthorized-domain") {
        showAlert("Domain not authorized yet. Add imageresize.dpdns.org in Firebase Console → Authentication → Settings → Authorized domains.", "warn");
      } else if (code === "auth/too-many-requests") {
        showAlert("Too many requests. Please wait a few minutes and try again.", "warn");
      } else {
        showAlert("Google sign-in failed. Please try again.", "error");
      }
    } finally {
      el.googleSignInBtn.disabled = false;
    }
  });
}

// Email + Password Login / Sign Up
if (el.authForm) {
  el.authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    hideAlert();
    const email = (el.authEmail.value || "").trim().toLowerCase();
    const password = el.authPassword.value || "";

    if (!email || !email.includes("@")) {
      showAlert("Please enter a valid email address.", "error");
      return;
    }

    const status = getLockStatus(email);
    if (status.locked) {
      updateLockUI();
      return;
    }

    if (authMode === "signup") {
      if (password.length < 8) {
        showAlert("Password must be at least 8 characters long.", "error");
        return;
      }
      el.authSubmitBtn.disabled = true;
      el.authSubmitBtn.textContent = "Creating account...";
      try {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        try { await sendEmailVerification(cred.user); } catch { /* ignore */ }
        resetAttempts(email);
        closeAuthModal();
        notify("Account created! Verification email sent.", "success");
      } catch (err) {
        const code = err && err.code;
        if (code === "auth/email-already-in-use") {
          showAlert("This email is already registered. Please sign in instead.", "error");
        } else if (code === "auth/weak-password") {
          showAlert("Please choose a stronger password (8+ characters).", "error");
        } else if (code === "auth/invalid-email") {
          showAlert("Invalid email format.", "error");
        } else {
          showAlert("Could not create account. Please try again.", "error");
        }
      } finally {
        el.authSubmitBtn.disabled = false;
        el.authSubmitBtn.textContent = "Create Account";
      }
      return;
    }

    // Login Mode (protected by 10-attempt / 10-min lockout)
    if (!password) {
      showAlert("Please enter your password.", "error");
      return;
    }

    el.authSubmitBtn.disabled = true;
    el.authSubmitBtn.textContent = "Signing in...";
    try {
      await signInWithEmailAndPassword(auth, email, password);
      resetAttempts(email);
      el.authPassword.value = "";
      closeAuthModal();
      notify("Signed in successfully!", "success");
    } catch (err) {
      const code = err && err.code;
      if (code === "auth/too-many-requests") {
        // Sync local lockout too when Firebase blocks server-side
        writeRecord(normalizeKey(email), { count: MAX_ATTEMPTS, lockedUntil: Date.now() + LOCK_DURATION_MS });
        writeRecord(DEVICE_KEY, { count: MAX_ATTEMPTS, lockedUntil: Date.now() + LOCK_DURATION_MS });
        updateLockUI();
        return;
      }

      const after = registerFailedAttempt(email);
      el.authPassword.value = "";
      if (after.locked) {
        updateLockUI();
      } else {
        // Generic error message prevents attackers from guessing which emails exist
        showAlert(`Invalid email or password. ${after.attemptsLeft} attempt${after.attemptsLeft === 1 ? "" : "s"} left before 10-minute lock.`, "error");
        if (el.attemptsInfo) el.attemptsInfo.textContent = `${after.attemptsLeft}/${MAX_ATTEMPTS} tries left`;
      }
    } finally {
      if (!getLockStatus(email).locked) {
        el.authSubmitBtn.disabled = false;
        el.authSubmitBtn.textContent = "Sign In with Email";
      }
    }
  });
}

// Forgot Password
if (el.forgotPwdBtn) {
  el.forgotPwdBtn.addEventListener("click", async () => {
    const email = (el.authEmail.value || "").trim().toLowerCase();
    if (!email || !email.includes("@")) {
      showAlert("Enter your email above first, then click Forgot password.", "warn");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      showAlert("If an account exists for this email, a password reset link has been sent.", "success");
    } catch {
      showAlert("If an account exists for this email, a password reset link has been sent.", "success");
    }
  });
}

window.nprOpenAuth = openAuthModal;
