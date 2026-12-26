import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth } from '../../firebase/firebase';
import google from '../../assets/google.png';
import './Auth.css';

function Auth({isOpen, onClose, onSuccess}) {
  const navigate = useNavigate();
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) {
    return null;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setFormMessage("");

    try {
      const { email, password } = event.currentTarget.elements;
      await signInWithEmailAndPassword(auth, email.value, password.value);
      onClose?.();
      if (onSuccess) {
        onSuccess();
      } else {
        navigate('/for-you');
      }
    } catch (error) {
      setFormMessage(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

    const handleGuestLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, "guest@gmail.com", "guest123");
      onClose?.();
      if (onSuccess) {
        onSuccess();
      } else {
        navigate('/for-you');
      }
    } catch (error) {
      setFormMessage(error.message);
    }
  };

    const handleGoogleLogin = async () => {
      try {
        await signInWithPopup(auth, new GoogleAuthProvider());
        onClose?.();
        if (onSuccess) {
          onSuccess();
        } else {
          navigate('/for-you');
        }
      } catch (error) {
        setFormMessage(error.message);
      }
    };

  return (
    <div className="auth__wrapper">
        <div className="auth">
            <div className="auth__content">
                <div className="auth__title">Log in to Summarist</div>
                <button
                    type="button"
                    className="btn guest__btn--wrapper"
                    onClick={handleGuestLogin}
                >
                    <figure className="guest__icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-user"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </figure>
                    <div>Login as Guest</div>
                </button>
                    <div className="auth__seperator">
                        <div className="auth__seperator--text">or</div>
                    </div>
                    <button
                        type="button"
                        className="btn google__btn--wrapper"
                        onClick={handleGoogleLogin}
                    >
                        <figure className="google__icon">
                            <img src={google} alt="" />
                            </figure>
                            <div>Login with Google</div>
                    </button>
                    <div className="auth__seperator--text">or</div>
                    <form className="auth__main--form" onSubmit={handleSubmit}>
                        <input placeholder="Email Address"
                               type="email"
                               name="email"
                               autoComplete="email"
                               required 
                        />
                        <input placeholder="Password" 
                               type="password" 
                               name="password"
                               autoComplete="current-password"
                               required 
                        />
                        <button type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Signing in..." : "Login"}
                        </button>
                    </form>
                    {formMessage && <div role="status">{formMessage}</div>}
            </div>
            <div className="auth__forgot--password">Forgot your password?</div>
            <button className="auth__switch--btn">Don't have an account?</button>
            <button type="button" className="auth__close--btn" aria-label="Close login" onClick={onClose}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-x"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
        </div>
      
    </div>
  );
}

  export default Auth;