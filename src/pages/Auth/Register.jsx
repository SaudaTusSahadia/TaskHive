import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast, ToastContainer } from 'react-toastify';
import { LuEyeClosed } from 'react-icons/lu';
import { FaGoogle, FaRegEye } from 'react-icons/fa';
import Lottie from 'lottie-react';
import animation from '../../assets/illustrations/register.json';
import { motion } from 'framer-motion';
import { AuthContext } from '../../context/AuthContext';
import { SuccessToast } from '../../utils/ToastShow';


const saveUserToDB = async (userData) => {
  const res = await fetch(`${import.meta.env.VITE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return res.json();
};

const Register = () => {
  const { createUser, setUser, updateUser, coinLoader,setCoinLoader } = useContext(AuthContext);
  const [passwordError, setPasswordError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('Worker');
  const navigate = useNavigate();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // utils/uploadImageToImgBB.js
 const uploadImageToImgBB = async (imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);
    const imgbbApiKey = "0d468fd146d3353f662f2d4379c55ac5";
  const response = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbApiKey}`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();
  if (data.success) {
    return data.data.url;
  } else {
    throw new Error("Failed to upload image");
  }
};


  const handleRegister = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setEmailError('');

    const form = e.target;
    const name = form.name.value;
    const photoFile = form.photo.files[0]; // ✅ image file
    const email = form.email.value;
    const password = form.password.value;
    const selectedRole = form.role.value;

    if (!emailRegex.test(email)) {
      setEmailError('Invalid email format');
      return;
    }

    const checkPass1 = /(?=.*[A-Z])/;
    const checkPass2 = /(?=.*[a-z])/;
    const checkPass3 = /(?=.*\d)/;
    if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    } else if (!checkPass1.test(password)) {
      setPasswordError('Must contain at least one uppercase letter');
      return;
    } else if (!checkPass2.test(password)) {
      setPasswordError('Must contain at least one lowercase letter');
      return;
    } else if (!checkPass3.test(password)) {
      setPasswordError('Must contain at least one number');
      return;
    }

    try {
      const imageURL = await uploadImageToImgBB(photoFile); 

      const coins = selectedRole === 'Worker' ? 10 : 50;

      const result = await createUser(email, password);
      const user = result.user;

      await updateUser({ displayName: name, photoURL: imageURL });

      const userData = {
        uid: user.uid,
        name,
        email,
        photoURL: imageURL,
        role: selectedRole,
        coins,
      };

      await saveUserToDB(userData);
      setUser({ ...user, displayName: name, photoURL: imageURL, role: selectedRole, coins });

      SuccessToast('Registered successfully!')
      navigate('/')
      setCoinLoader(!coinLoader);

    } catch (err) {
      if (err.code === 'auth/email-already-in-use') {
        setEmailError('Email already exists');
      } else {
        toast.error(err.message || 'Registration failed');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 md:mt-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="shadow-2xl rounded-3xl border border-blue-300 w-full max-w-5xl flex flex-col md:flex-row overflow-hidden"
      >
        {/* Animation Section */}
        <div className="md:w-1/2 flex items-center justify-center p-8">
          <Lottie animationData={animation} loop={true} className="w-full max-w-xs md:max-w-md" />
        </div>

        {/* Form Section */}
        <div className="md:w-1/2 p-8">
          <h1 className="text-2xl font-bold text-center text-blue-600 mb-2">Create Your Account</h1>
          <p className="text-center text-sm text-gray-500 mb-6">Join TaskHive today</p>
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Full Name</label>
              <input name="name" type="text" className="input input-bordered w-full mt-1" placeholder="John Doe" required />
            </div>

            <div>
              <label className="text-sm font-medium">Profile Image</label>
              <input name="photo" type="file" accept="image/*" className="file-input file-input-bordered w-full mt-1" required />
            </div>

            <div>
              <label className="text-sm font-medium">Email Address</label>
              <input name="email" type="email" className="input input-bordered w-full mt-1" placeholder="john@example.com" required />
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
                onChange={(e) => setRole(e.target.value)}
                required
              >
                <option value="Worker">Worker</option>
                <option value="Buyer">Buyer</option>
              </select>
            </div>

            <button type="submit" className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
              Register
            </button>
          </form>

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
