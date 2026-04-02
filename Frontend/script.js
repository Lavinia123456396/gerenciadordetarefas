// Cadastro
const registerForm = document.querySelector(".register form");

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = registerForm.querySelector("input[type='text']").value;
  const password = registerForm.querySelector("input[type='password']").value;

  if (!username || !password) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const data = await response.text();
    alert(data);

  } catch (error) {
    alert("Erro ao conectar com o servidor");
  }
});


// Login
const loginForm = document.querySelector(".login form");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = loginForm.querySelector("input[type='text']").value;
  const password = loginForm.querySelector("input[type='password']").value;

  if (!username || !password) {
    alert("Preencha todos os campos!");
    return;
  }

  try {
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ username, password })
    });

    const data = await response.text();

    if (response.ok) {
      alert(data);
      // aqui você pode redirecionar
      // window.location.href = "home.html";
    } else {
      alert(data);
    }

  } catch (error) {
    alert("Erro ao conectar com o servidor");
  }
});