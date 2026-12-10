import { Link } from "react-router-dom";

const CheckoutSuccess = () => {
  return (
    <div className="bg-gray-100 h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md">
        
        <svg
          viewBox="0 0 24 24"
          className="text-green-600 w-16 h-16 mx-auto mb-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M9 12l2 2 4-4" />
        </svg>

        <h3 className="text-2xl font-semibold text-gray-900">
          Payment Done!
        </h3>

        <p className="text-gray-600 mt-2">
          Thank you for completing your secure online payment.
        </p>

        <p className="mt-1 text-gray-500">Have a great day!</p>

        <div className="mt-8">
          <Link
            to="/home"
            className="px-6 py-3 bg-buttonBgColor text-white font-semibold rounded-md hover:opacity-90 transition"
          >
            Go Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSuccess;