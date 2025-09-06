// 🔹 Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDFActAoJTuBWaZPEJIYcC2VONNL-1nmG4",
  authDomain: "flynoo.firebaseapp.com",
  projectId: "flynoo",
  storageBucket: "flynoo.firebasestorage.app",
  messagingSenderId: "620765714162",
  appId: "1:620765714162:web:6d7c1dbbbc72b18f1ca26b"
};

// 🔹 Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// 🔹 Email/Password Login
function loginEmail() {
  const email = document.getElementById("email").value.trim();
  const pass = document.getElementById("password").value.trim();
  const errorDiv = document.getElementById("errorMsg");

  errorDiv.innerText = ""; // Clear previous errors

  if(!email || !pass) {
    errorDiv.innerText = "Please fill both email and password!";
    return;
  }

  auth.signInWithEmailAndPassword(email, pass)
    .then(userCredential => {
      localStorage.setItem("flynooUser", JSON.stringify(userCredential.user));
      window.location.href = "home.html";
    })
    .catch(err => {
      if(err.code === "auth/user-not-found") errorDiv.innerText = "User not found!";
      else if(err.code === "auth/wrong-password") errorDiv.innerText = "Wrong password!";
      else if(err.code === "auth/invalid-email") errorDiv.innerText = "Invalid email!";
      else errorDiv.innerText = err.message;
    });
}

// 🔹 Google Login with popup select account
let googlePopupOpen = false;

function loginGoogle() {
  if(googlePopupOpen) return; // Prevent multiple popups
  googlePopupOpen = true;

  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' }); // Always show account selection

  auth.signInWithPopup(provider)
    .then(result => {
      localStorage.setItem("flynooUser", JSON.stringify(result.user));
      window.location.href = "home.html";
    })
    .catch(err => alert(err.message))
    .finally(() => { googlePopupOpen = false; });
}

// 🔹 Already logged in → redirect
window.onload = function() {
  const user = localStorage.getItem("flynooUser");
  if(user) window.location.href = "home.html";
}

// 🔹 Logout function (use in home.html)
function logout() {
  auth.signOut().then(() => {
    localStorage.removeItem("flynooUser");
    window.location.href = "login.html";
  });
}
