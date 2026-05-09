import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// Constants for styles
const STYLES = {
  container: 'min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 flex items-center justify-center p-4',
  form: 'flex flex-col items-center w-[90%] sm:w-full sm:max-w-md m-auto gap-4 text-gray-800 font-Gabriela bg-white p-6 rounded-lg shadow-md',
  titleWrapper: 'inline-flex items-center gap-2 mb-2',
  title: 'prata-regular text-3xl text-light-choco',
  titleHighlight: 'text-dark-choco font-medium',
  line: 'border-none h-[1.5px] w-8 bg-dark-choco',
  input: 'w-full px-3 py-2 border border-gray-800 rounded focus:outline-none focus:ring-2 focus:ring-dark-choco transition-all duration-300',
  linksWrapper: 'w-full flex justify-between text-sm mt-[-8px]',
  link: 'cursor-pointer text-gray-600 hover:text-dark-choco transition-colors duration-300',
  button: 'bg-dark-choco text-white font-light px-8 py-2 mt-4 rounded hover:bg-opacity-90 transition-all duration-300',
  error: 'text-red-500 text-sm mt-1'
};

const Login = () => {
  const [currentState, setCurrentState] = useState('Sign Up');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const backendURL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  // Refs for GSAP animations
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const titleRef = useRef(null);
  const inputsRef = useRef([]);
  const buttonRef = useRef(null);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Form submission handler
  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setError('');

    // Basic validation
    if (currentState === 'Sign Up' && !formData.name) {
      setError('Name is required for sign up.');
      return;
    }
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      setError('A valid email is required.');
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    try{
      if(currentState === 'Sign Up'){
        const res = await fetch(backendURL + '/api/user/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: formData.name, email: formData.email, password: formData.password })
        })
        const data = await res.json()
        if(data && data.success && data.token){
          localStorage.setItem('hoc_user_token', data.token)
          navigate('/')
        } else {
          setError(data?.message || 'Sign up failed')
          return
        }
      } else {
        const res = await fetch(backendURL + '/api/user/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: formData.email, password: formData.password })
        })
        const data = await res.json()
        if(data && data.success && data.token){
          localStorage.setItem('hoc_user_token', data.token)
          navigate('/')
        } else {
          setError(data?.message || 'Login failed')
          return
        }
      }
      setFormData({ name: '', email: '', password: '' })
    }catch(e){
      setError('Request failed')
    }
  };

  // GSAP Animations
  useEffect(() => {
    if (!containerRef.current || !formRef.current || !titleRef.current || !buttonRef.current) return;

    // Container animation
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { 
        opacity: 1, 
        duration: 1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%'
        }
      }
    );

    // Form animation
    gsap.fromTo(
      formRef.current,
      { scale: 0.95, opacity: 0, y: 20 },
      { 
        scale: 1, 
        opacity: 1, 
        y: 0, 
        duration: 1, 
        ease: 'elastic.out(1, 0.75)',
        scrollTrigger: {
          trigger: formRef.current,
          start: 'top 80%'
        }
      }
    );

    // Title animation
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: -20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 90%'
        }
      }
    );

    // Inputs animation
    inputsRef.current.forEach((input, index) => {
      if (!input) return;
      gsap.fromTo(
        input,
        { opacity: 0, x: -20 },
        { 
          opacity: 1, 
          x: 0, 
          duration: 0.8, 
          delay: index * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: input,
            start: 'top 90%'
          },
          onStart: () => {
            // Hover animation for inputs
            const handleMouseEnter = () => {
              gsap.to(input, { 
                borderColor: '#543A14', // dark-choco
                duration: 0.3, 
                ease: 'power2.out' 
              });
            };
            const handleMouseLeave = () => {
              gsap.to(input, { 
                borderColor: '#1F2937', // gray-800
                duration: 0.3, 
                ease: 'power2.in' 
              });
            };
            input.addEventListener('mouseenter', handleMouseEnter);
            input.addEventListener('mouseleave', handleMouseLeave);
          }
        }
      );
    });

    // Button animation
    gsap.fromTo(
      buttonRef.current,
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: buttonRef.current,
          start: 'top 90%'
        },
        onStart: () => {
          // Hover animation for button
          const handleMouseEnter = () => {
            gsap.to(buttonRef.current, { 
              scale: 1.05, 
              backgroundColor: 'rgba(84, 58, 20, 0.9)', // dark-choco with opacity
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
              duration: 0.3, 
              ease: 'power2.out' 
            });
          };
          const handleMouseLeave = () => {
            gsap.to(buttonRef.current, { 
              scale: 1, 
              backgroundColor: '#543A14', // dark-choco
              boxShadow: 'none',
              duration: 0.3, 
              ease: 'power2.in' 
            });
          };
          buttonRef.current.addEventListener('mouseenter', handleMouseEnter);
          buttonRef.current.addEventListener('mouseleave', handleMouseLeave);
        }
      }
    );
  }, []);

  // Animate toggle between Sign Up and Login
  useEffect(() => {
    if (!formRef.current) return;
    gsap.fromTo(
      formRef.current,
      { opacity: 0, scale: 0.98 },
      { 
        opacity: 1, 
        scale: 1, 
        duration: 0.5, 
        ease: 'power3.out'
      }
    );
  }, [currentState]);

  return (
    <div ref={containerRef} className={STYLES.container}>
      <form
        ref={formRef}
        onSubmit={onSubmitHandler}
        className={STYLES.form}
      >
        <div ref={titleRef} className={STYLES.titleWrapper}>
          <p className={STYLES.title}>
            {currentState === 'Sign Up' ? 'Sign' : 'Log'} <span className={STYLES.titleHighlight}>{currentState === 'Sign Up' ? 'Up' : 'In'}</span>
          </p>
          <hr className={STYLES.line} />
        </div>
        {currentState === 'Login' ? null : (
          <input
            ref={el => inputsRef.current[0] = el}
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={STYLES.input}
            placeholder="Name"
            required
          />
        )}
        <input
          ref={el => inputsRef.current[1] = el}
          type="email"
          name="email"
          value={formData.email}
          onChange={handleInputChange}
          className={STYLES.input}
          placeholder="Email"
          required
        />
        <input
          ref={el => inputsRef.current[2] = el}
          type="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
          className={STYLES.input}
          placeholder="Password"
          required
        />
        {error && <p className={STYLES.error}>{error}</p>}
        <div className={STYLES.linksWrapper}>
          <p
            className={STYLES.link}
            onClick={() => navigate('/forgot-password')}
          >
            Forgot Your Password?
          </p>
          {currentState === 'Login' ? (
            <p
              onClick={() => setCurrentState('Sign Up')}
              className={STYLES.link}
            >
              Create One!
            </p>
          ) : (
            <p
              onClick={() => setCurrentState('Login')}
              className={STYLES.link}
            >
              Login Here!
            </p>
          )}
        </div>
        <button ref={buttonRef} type="submit" className={STYLES.button}>
          {currentState === 'Login' ? 'Sign In' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
};

export default Login;
