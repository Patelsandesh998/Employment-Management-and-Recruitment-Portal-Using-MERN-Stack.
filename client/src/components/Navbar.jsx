import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Navbar = () => {
  const { openSignIn } = useClerk();
  const { isSignedIn, user } = useUser();
  const navigate = useNavigate();
  const { setShowRecruiterLogin } = useContext(AppContext);

  return (
    <div className="shadow py-4 bg-white">
      <div className="container px-4 2xl:px-20 mx-auto flex justify-between items-center">
        <img
          onClick={() => navigate('/')}
          className="cursor-pointer"
          src={assets.logo}
          alt="Logo"
        />

        <div className="flex items-center space-x-4 ml-auto">

          {!isSignedIn && (
            <button
              onClick={() => setShowRecruiterLogin(true)}
              className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
            >
              Recruiter Login
            </button>
          )}

          {isSignedIn ? (
            <div className="flex items-center space-x-3">
              <Link
                to="/applications"
                className="text-gray-700 font-medium hover:text-blue-600 transition"
              >
                Applied Jobs
              </Link>

              <p className="text-gray-500">|</p>

              <p className="text-gray-700 font-medium max-sm:hidden">
                Hi, {user.firstName + ' ' + user.lastName}
              </p>

              <UserButton afterSignOutUrl="/" />
            </div>
          ) : (
            <button
              onClick={() => openSignIn()}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
