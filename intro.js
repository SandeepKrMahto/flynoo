    // After intro animation (3 sec), check login
    setTimeout(() => {
      const isLoggedIn = localStorage.getItem("isLoggedIn");
      if (isLoggedIn === "true") {
        window.location.href = "home.html";
      } else {
        window.location.href = "login.html";
      }
    }, 4000);