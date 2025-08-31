// Configuración de tu proyecto de Firebase.
// Reemplaza los valores con los de tu consola de Firebase.

const firebaseConfig = {
    apiKey: "AIzaSyDdfN41BxW4M_zAsBZlEDfnk71LJInS0GU",
    authDomain: "nostalgia-15c77.firebaseapp.com",
    databaseURL: "https://nostalgia-15c77-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "nostalgia-15c77",
    storageBucket: "nostalgia-15c77.firebasestorage.app",
    messagingSenderId: "403422988600",
    appId: "1:403422988600:web:741b9d80a8896b18e499cd",
    measurementId: "G-541BZZPV4Q"
  };

console.error('1. Inicializando Firebase con la configuración proporcionada...');
firebase.initializeApp(firebaseConfig);
console.error('✅ Firebase inicializado correctamente.');

// Configura FirebaseUI.
const uiConfig = {
	signInFlow: 'popup', // <-- Añade esta línea
    signInSuccessUrl: 'home.html',
    signInOptions: [
        firebase.auth.GoogleAuthProvider.PROVIDER_ID,
        firebase.auth.EmailAuthProvider.PROVIDER_ID,
    ],
    callbacks: {
        signInSuccessWithAuthResult: function(authResult, redirectUrl) {
            console.error('3. Inicio de sesión exitoso. 🥳');
            console.error('Usuario:', authResult.user);
            console.error('Redirect URL:', redirectUrl);
            return true; // Devuelve true para que la redirección funcione.
        },
        signInFailure: function(error) {
            console.error('❌ Error en el inicio de sesión. Detalles del error:', error);
            // Puedes añadir más lógica aquí para mostrar el error al usuario.
        }
    }
};

console.error('2. Renderizando el widget de FirebaseUI...');
// Inicializa FirebaseUI y renderiza el widget en el contenedor HTML.
const ui = new firebaseui.auth.AuthUI(firebase.auth());
ui.start('#firebaseui-auth-container', uiConfig);

// Añade un listener para el estado de autenticación
firebase.auth().onAuthStateChanged((user) => {
    if (user) {
        console.error('4. Estado de autenticación detectado: Usuario autenticado. ✅');
        user.getIdToken()
            .then((idToken) => {
                console.error("-------------------");
                console.error("Token JWT:");
                console.error(idToken);
                console.error("-------------------");
            })
            .catch((error) => {
                console.error("Error al obtener el token:", error);
            });
    } else {
        console.error('4. Estado de autenticación detectado: Usuario no autenticado. ❌');
    }
});


function cerrarSession(){
	firebase.auth().signOut();
}