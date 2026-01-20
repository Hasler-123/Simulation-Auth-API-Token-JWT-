// Variable pour stocker le token JWT (simulation)
    let token = null;

    // -----------------------------
    // SIMULATION DU LOGIN
    // -----------------------------
    function login() {
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const result = document.getElementById('loginResult');

      // Vérification simple côté front
      if (!email || !password) {
        result.textContent = 'Email et mot de passe requis';
        result.className = 'error';
        return;
      }

      // 👉 SIMULATION BACKEND
      // En réalité, on ferait un fetch POST /login
      if (email === 'test@mail.com' && password === '1234') {
        // Faux token JWT (juste pour comprendre)
        token = 'fake-jwt-token-123456';

        result.textContent = 'Connexion réussie ✅ Token généré';
        result.className = 'success';
      } else {
        result.textContent = 'Identifiants invalides ❌';
        result.className = 'error';
      }
    }

    // -----------------------------
    // APPEL API AVEC TOKEN
    // -----------------------------
    function getTransactions() {
      const result = document.getElementById('apiResult');

      // Vérifie si le token existe
      if (!token) {
        result.textContent = '❌ Accès refusé : pas de token';
        return;
      }

      // 👉 SIMULATION D'UNE API PROTÉGÉE
      // Normalement : fetch('/api/transactions', { headers: Authorization })
      const fakeApiResponse = {
        status: 200,
        data: [
          { id: 1, amount: 1000, status: 'SUCCESS' },
          { id: 2, amount: 500, status: 'PENDING' }
        ]
      };

      result.textContent = JSON.stringify(fakeApiResponse.data, null, 2);
    }