
document.addEventListener('DOMContentLoaded', () => {
    const signInForm = document.getElementById('sign-in-form');
    const signUpForm = document.getElementById('sign-up-form');
    const showSignUp = document.getElementById('show-signup');
    const showSignIn = document.getElementById('show-signin');

    showSignUp.addEventListener('click', (e) => {
        e.preventDefault();
        signInForm.style.display = 'none';
        signUpForm.style.display = 'block';
    });

    showSignIn.addEventListener('click', (e) => {
        e.preventDefault();
        signUpForm.style.display = 'none';
        signInForm.style.display = 'block';
    });

    // Dummy authentication logic
    const signIn = document.getElementById('sign-in');
    signIn.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Signed in successfully! (This is a demo)');
        window.location.href = 'index.html';
    });

    const signUp = document.getElementById('sign-up');
    signUp.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Account created successfully! (This is a demo)');
        window.location.href = 'index.html';
    });
});
