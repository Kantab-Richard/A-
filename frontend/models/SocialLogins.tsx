import React from "react";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaGithub } from "react-icons/fa";

/**
 * Custom Feide Icon Component
 * Feide uses specific branding (typically a dark blue circle with a stylized 'f').
 */
const FeideIcon = () => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="50" cy="50" r="50" fill="#003057" />
    <path
      d="M65 30H55C50 30 45 35 45 40V50H40V60H45V80H55V60H65V50H55V40H65V30Z"
      fill="white"
    />
  </svg>
);

const SocialLogins: React.FC = () => {
  const handleLogin = (provider: string) => {
    // Implement your NextAuth or custom OAuth logic here
    console.log(`Logging in with ${provider}`);
  };

  const buttonStyle = "flex items-center justify-center gap-2 p-2 border rounded-md hover:bg-gray-50 transition-colors w-full";

  return (
    <div className="flex flex-col gap-3 w-full max-w-sm">
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center"><span className="w-full border-t"></span></div>
        <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-gray-500">Or continue with</span></div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button onClick={() => handleLogin('google')} className={buttonStyle}>
          <FcGoogle className="text-xl" />
          <span>Google</span>
        </button>

        <button onClick={() => handleLogin('facebook')} className={buttonStyle}>
          <FaFacebook className="text-xl text-[#1877F2]" />
          <span>Facebook</span>
        </button>

        <button onClick={() => handleLogin('github')} className={buttonStyle}>
          <FaGithub className="text-xl text-[#333]" />
          <span>GitHub</span>
        </button>

        <button onClick={() => handleLogin('feide')} className={buttonStyle}>
          <FeideIcon />
          <span>Feide</span>
        </button>
      </div>
    </div>
  );
};

export default SocialLogins;