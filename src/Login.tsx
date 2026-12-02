function Login() {
  const isLoggedIn = boolean(localStorage.getItem('isLoggedIn'));

  if (isLoggedIn) {
    return <h1>Selamat datang kembali!</h1>;
  } else {
    return <h1>Silakan login terlebih dahulu.</h1>;
  }
}

export default Login;
