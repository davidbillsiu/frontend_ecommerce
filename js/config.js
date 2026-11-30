const API_PRODUCAO = 'https://backendecomerce-production-33f14266.up.railway.app';

window.API_URL = (location.hostname === 'localhost' || location.hostname === '127.0.0.1')
  ? 'http://localhost:3000'
  : API_PRODUCAO.replace(/\/+$/, '');

// ID do cliente OAuth do Google (Google Cloud Console → Credenciais). Termina em .apps.googleusercontent.com
// Enquanto estiver com o texto de exemplo, o botão "Entrar com o Google" fica escondido.
window.GOOGLE_CLIENT_ID = 'COLE_AQUI_O_ID_DO_CLIENTE.apps.googleusercontent.com';
