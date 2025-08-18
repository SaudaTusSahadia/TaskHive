import React, { use } from "react";
import { useNavigate } from "react-router";

import Lottie from "lottie-react";
import profileAnimation from "../../assets/illustrations/profile.json";
import Container from "../../utils/Container";
import { AuthContext } from "../../context/AuthContext";
import { SuccessToast } from "../../utils/ToastShow";

const UpdateProfile = () => {
  const { updateUser, user,coinLoader,setCoinLoader } = use(AuthContext);
  console.log(user);
  const navigate = useNavigate();

  const handleUpdate = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    console.log(name, photo);

    updateUser({ displayName: name, photoURL: photo }).then(() => {
        setCoinLoader(!coinLoader)
        SuccessToast("Profile updated successfully!");
    });
  };

  return (
<Container className="min-h-screen px-4 py-10">
  <div className="boxcss">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start justify-center max-w-6xl mx-auto">
      
      {/* Profile Display Section */}
      <div className="text-center space-y-4">
        <Lottie
          animationData={profileAnimation}
          loop={true}
          className="w-48 max-w-full mx-auto"
        />
        <h1 className="text-2xl sm:text-3xl font-bold text-blue-700 break-words">
          {user.name}
        </h1>
        <p className="text-base sm:text-lg break-words">{user.email}</p>
        <img
          src={user.photoURL}
          alt="User"
          className="w-32 sm:w-40 h-32 sm:h-40 rounded-xl border-4 border-blue-300 object-cover mx-auto"
        />
      </div>

      {/* Profile Update Form */}
      <div className="cardbg p-5 sm:p-8 rounded-2xl shadow w-full">
        <h2 className="headercss text-xl sm:text-2xl mb-6">Update Profile</h2>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              defaultValue={user?.email}
              disabled
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Full Name
            </label>
            <input
              name="name"
              type="text"
              defaultValue={user?.name}
              placeholder="John Doe"
              required
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Photo URL
            </label>
            <input
              name="photo"
              type="text"
              defaultValue={user?.photoURL}
              placeholder="https://example.com/photo.jpg"
              required
              className="input input-bordered w-full"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full mt-4"
          >
            Update Profile
          </button>
        </form>
      </div>
    </div>
  </div>
</Container>

  );
};

export default UpdateProfile;
