import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div className="flex h-screen">
      {/* Form */}
      <div className="w-1/2 flex flex-col justify-center px-16">
        <Link to="/" className="text-sm text-blue-600 mb-6">← Back to Homepage</Link>
        <h2 className="text-3xl font-bold mb-6">Create New Account</h2>
        <form className="space-y-4">
          <input type="text" placeholder="Full Name" className="w-full border rounded-lg px-4 py-2" />
          <input type="email" placeholder="Email Address" className="w-full border rounded-lg px-4 py-2" />
          <input type="password" placeholder="Password" className="w-full border rounded-lg px-4 py-2" />
          <input type="password" placeholder="Confirm Password" className="w-full border rounded-lg px-4 py-2" />
          <button className="w-full bg-blue-900 text-white py-2 rounded-lg">Create Account</button>
        </form>

        <div className="mt-6 text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 font-semibold">Log In</Link>
        </div>
      </div>

      {/* Image */}
      <div className="w-1/2">
        <img src="https://picsum.photos/600/800?random=3" alt="Register Visual" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}
