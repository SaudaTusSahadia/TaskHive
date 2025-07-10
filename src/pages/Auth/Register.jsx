import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import { LuEyeClosed } from 'react-icons/lu';
import { FaGoogle, FaRegEye } from 'react-icons/fa';
import Lottie from 'lottie-react';
import animation from '../../assets/illustrations/register.json';
import { motion } from 'framer-motion';
import { AuthContext } from '../../context/AuthContext';

// Dummy function: Replace with your actual API/database call
const saveUserToDB = async (userData) => {
  // Example: await fetch('/api/users', { method: 'POST', body: JSON.stringify(userData) });
  return Promise.resolve({ success: true });
};

const Register = () => {
  const { createUser, setUser, updateUser, signInWithGoogle } = useContext(AuthContext);
  const [passwordError, setPasswordError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('Worker');
  const navigate = useNavigate();

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleRegister = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setEmailError('');

    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    const selectedRole = form.role.value;

    // Email validation
    if (!emailRegex.test(email)) {
      setEmailError('Invalid email format');
      return;
    }

    // Password validation
    const checkPass1 = /(?=.*[A-Z])/;
    const checkPass2 = /(?=.*[a-z])/;
    const checkPass3 = /(?=.*\d)/;
    if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    } else if (!checkPass1.test(password)) {
      setPasswordError('Password must contain at least one uppercase letter');
      return;
    } else if (!checkPass2.test(password)) {
      setPasswordError('Password must contain at least one lowercase letter');
      return;
    } else if (!checkPass3.test(password)) {
      setPasswordError('Password must contain at least one number');
      return;
    }

    // Assign coins based on role
    const coins = selectedRole === 'Worker' ? 10 : 50;

    // Try to create user
    createUser(email, password)
      .then(async (result) => {
        const user = result.user;
        await updateUser({ displayName: name, photoURL: photo });
        setUser({ ...user, displayName: name, photoURL: photo, role: selectedRole, coins });

        // Save user info to DB
        const userData = {
          name,
          email,
          photoURL: photo,
          role: selectedRole,
          coins,
          uid: user.uid,
        };
        try {
          await saveUserToDB(userData);
          toast.success('Registered successfully!', {
            position: 'top-right',
            autoClose: 4000,
            theme: 'colored',
          });
          setTimeout(() => {
            navigate('/');
          }, 1000);
        } catch (dbError) {
          toast.error('Failed to save user info to database');
        }
      })
      .catch((error) => {
        if (error.code === 'auth/email-already-in-use') {
          setEmailError('Email already exists');
        } else {
          toast.error(error.message || 'Registration failed');
        }
      });
  };

  const handleGoogleSignIn = () => {
    signInWithGoogle().then(() => {
      navigate('/');
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 md:mt-16">
      <title>Register | TaskHive</title>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="shadow-2xl rounded-3xl border border-blue-300 w-full max-w-5xl flex flex-col md:flex-row overflow-hidden"
      >
        {/* Animation Section */}
        <div className="md:w-1/2  flex items-center justify-center p-8">
          <Lottie animationData={animation} loop={true} className="w-full max-w-xs md:max-w-md" />
        </div>
        {/* Form Section */}
        <div className="md:w-1/2 p-8">
          <h1 className="text-2xl font-bold text-center text-blue-600 mb-2">Create Your Account</h1>
          <p className="text-center text-sm text-gray-500 mb-6">Join TaskHive today</p>
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Full Name</label>
              <input
                name="name"
                type="text"
                className="input input-bordered w-full mt-1"
                placeholder="John Doe"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Photo URL</label>
              <input
                name="photo"
                type="text"
                className="input input-bordered w-full mt-1"
                placeholder="https://example.com/photo.jpg"
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Email Address</label>
              <input
                name="email"
                type="email"
                className="input input-bordered w-full mt-1"
                placeholder="john@example.com"
                required
              />
              {emailError && <p className="text-sm text-red-500 mt-1">{emailError}</p>}
            </div>
            <div>
              <label className="text-sm font-medium">Password</label>
              <div className="relative mt-1">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className="input input-bordered w-full pr-10"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-1.5 right-3 bg-gray-100 p-1.5 rounded-full text-lg text-gray-600 hover:bg-gray-200 transition"
                >
                  {showPassword ? <LuEyeClosed /> : <FaRegEye />}
                </button>
              </div>
              {passwordError && <p className="text-sm text-red-500 mt-1">{passwordError}</p>}
            </div>
            <div>
              <label className="text-sm font-medium">Role</label>
              <select
                name="role"
                className="input input-bordered w-full mt-1"
                value={role}
                placement="Select your role"
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="Worker">Worker</option>
                <option value="Buyer">Buyer</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              Register
            </button>
          </form>
          <div className="divider my-5">or</div>
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="btn btn-outline w-full flex items-center justify-center gap-2   transition"
          >
            <FaGoogle className="text-blue-500 text-xl" />
            Continue with Google
          </button>
          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?{' '}
            <Link to="/auth/login" className="text-blue-500 hover:underline font-medium">
              Login here
            </Link>
          </p>
        </div>
      </motion.div>
      <ToastContainer />
    </div>
  );
};

export default Register;
