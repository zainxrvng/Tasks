const Form = ({
  name,
  setName,
  Password,
  setPassword,
  Email,
  setEmail,
  SetConfirmPass,
  ConfirmPassValue,
  SignUpForm,
  data,
}) => {
  return (
    <div className="flex justify-center align-middle items-center h-screen bg-black">
      <div className="bg-neutral-900 text-neutral-100 shadow-md rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-red-500 mb-6">
          Create an Account
        </h2>

        <form onSubmit={SignUpForm}>
          <div className="mb-4">
            <label className="block">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Your name"
              className="w-full px-4 py-2 border border-neutral-700 bg-neutral-800 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div className="mb-4">
            <label className="block">Email Address</label>
            <input
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-2 border border-neutral-700 bg-neutral-800 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div className="mb-4">
            <label className="block">Password</label>
            <input
              value={Password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="********"
              className="w-full px-4 py-2 border border-neutral-700 bg-neutral-800 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div className="mb-6">
            <label className="block">Confirm Password</label>
            <input
              value={ConfirmPassValue}
              onChange={(e) => SetConfirmPass(e.target.value)}
              type="password"
              placeholder="********"
              className="w-full px-4 py-2 border border-neutral-700 bg-neutral-800 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <button
            disabled={
              Email.trim() === 0 ||
              Password.length < 6 ||
              ConfirmPassValue !== Password
            }
            type="submit"
            className={`w-full disabled:bg-neutral-700 bg-red-600 hover:bg-red-700 text-white py-2 rounded-md transition duration-300`}
          >
            Sign Up
          </button>
        </form>

        <p className="text-sm text-center text-neutral-400 mt-4">
          Already have an account?{" "}
          <a href="#" className="text-red-500 hover:underline">
            Login
          </a>
        </p>

        {data && (
          <>
            <p>Name: {data.name}</p>
            <p>Email: {data.email}</p>
            <p>Password: {data.password}</p>
            <p>Confirm Password: {data.confirmPassword}</p>
          </>
        )}
      </div>
    </div>
  );
};

export default Form;
