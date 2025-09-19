const supabaseUrl = 'https://lirhoqnnhwciruraqwjt.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxpcmhvcW5uaHdjaXJ1cmFxd2p0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgxMzg0NjAsImV4cCI6MjA3MzcxNDQ2MH0.Wi8-RpsbBll2cJsKYvPPge2x1FdD62vcCKgQLgP9ORE';

const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const signupBtn = document.getElementById("signup");
const loginBtn = document.getElementById("login");

///=============================================///

async function signUp(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    console.error('Error signing up:', error.message);
  } else {
    console.log('Sign-up response:', data);
    alert('Check your email for a confirmation link.');
    window.location.href = 'dashboard.html';
  }
}

async function logIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    console.error('Error logging in:', error.message);
  } else {
    console.log('User logged in:', data);
    window.location.href = 'dashboard.html';
  }
}

document.getElementById('login').addEventListener('click', () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  logIn(email, password);
});

document.getElementById('signup').addEventListener('click', () => {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  signUp(email, password);
});
