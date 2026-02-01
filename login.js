function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  fetch("users.json")
    .then(res => res.json())
    .then(users => {
      let validUser = users.find(
        user => user.email === email && user.password === password
      );

      if (validUser) {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "movie.html";
      } else {
        document.getElementById("msg").innerText = "Invalid Login";
      }
    });
}


