import React from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../hooks/useAuth";

export default function Registration() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  const { registerUser } = useAuth();


  //What if registerUser gives data directly to firebase's createUserWithEmailAndPassword() function here?
  //Ans in step 2 , promt number 5
  const handleRegistration = (data) => {
    console.log("after registration", data);
    registerUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const password = watch("password");

  return (
    <div className="max-w-md w-full mx-auto p-6 bg-white rounded-xl shadow-md mt-10 mb-10">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        Create an Account
      </h2>

      <form
        onSubmit={handleSubmit(handleRegistration)}
        className="flex flex-col gap-4"
      >
        <div>
          <label
            htmlFor="name"
            className="block mb-1 text-sm font-medium text-gray-700"
          >
            Full Name
          </label>
          <input
            {...register("name", { required: true })}
            id="name"
            name="name"
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Jane Doe"
          />
          {errors.name?.type === "required" && (
            <p className="text-red-500">Name is required</p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block mb-1 text-sm font-medium text-gray-700"
          >
            Email Address
          </label>
          <input
            {...register("email", { required: true })}
            id="email"
            name="email"
            type="email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="you@example.com"
          />
          {errors.email?.type === "required" && (
            <p className="text-red-500">Email is required</p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="block mb-1 text-sm font-medium text-gray-700"
          >
            Password
          </label>
          <input
            {...register("password", { required: true, minLength: 6 })}
            id="password"
            name="password"
            type="password"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="••••••••"
          />
          {errors.password?.type === "required" && (
            <p className="text-red-500">Password is required</p>
          )}
          {errors.password?.type === "minLength" && (
            <p className="text-red-500">
              Password must be 6 character or longer
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="block mb-1 text-sm font-medium text-gray-700"
          >
            Confirm Password
          </label>
          <input
            {...register("confirmPassword", {
              required: true,
              validate: (value) => {
                return value === password || "Passwords do not match";
              },
            })}
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="••••••••"
          />
          {errors.confirmPassword?.type === "required" && (
            <p className="text-red-500">Confirm Password is required</p>
          )}
          {errors.confirmPassword?.type === "validate" && (
            <p className="text-red-500">Password do not match</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Register
        </button>
      </form>
    </div>
  );
}

/*

step 1: how the input data came to console browser: https://gemini.google.com/share/4c68c6e066c3
step 2: how the data went from input field to firebase cloud : https://gemini.google.com/share/a50c570163b8



*/
