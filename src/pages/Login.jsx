import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="flex h-screen">
      {/* Form */}
      <div className="w-1/2 flex flex-col justify-center px-16">
        <Link to="/" className="text-sm text-blue-600 mb-6">← Back to Homepage</Link>
        <h2 className="text-3xl font-bold mb-6">Log In</h2>
        <form className="space-y-4">
          <input type="email" placeholder="Email Address" className="w-full border rounded-lg px-4 py-2" />
          <input type="password" placeholder="Password" className="w-full border rounded-lg px-4 py-2" />
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" /> Remember Me
            </label>
            <a href="#" className="text-blue-600">Forgot Password?</a>
          </div>
          <button className="w-full bg-blue-900 text-white py-2 rounded-lg">Log In</button>
        </form>

        <div className="mt-6 text-center text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 font-semibold">Create One</Link>
        </div>
      </div>

      {/* Image */}
      <div className="w-1/2">
        <img src="https://picsum.photos/600/800?random=2" alt="Login Visual" className="w-full h-full object-cover" />
      </div>
    </div>
  );
}
