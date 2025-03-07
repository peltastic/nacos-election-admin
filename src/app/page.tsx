"use client";
import Input from "@/components/Input";
import Spinner from "@/components/Spinner";
import { useLoginAdminMutation } from "@/lib/features/auth";
import { notifications } from "@mantine/notifications";
import { Formik } from "formik";
import { useEffect } from "react";
import { setTokenCoookie } from "@/utils/storage";
import { useDispatch } from "react-redux";
import { setUserInfo } from "@/lib/slices/userSlice";
import { useRouter } from "next/navigation";
import { errorColor, successColor } from "@/utils/constants";
import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function Home() {
  const dispatch = useDispatch();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const [loginAdmin, { isLoading, isError, isSuccess, error, data }] =
    useLoginAdminMutation();

  useEffect(() => {
    if (isError) {
      notifications.show({
        message: (error as any).data?.message || "Something went wrong",
        color: errorColor,
      });
    }
    if (isSuccess) {
      if (data.status) {
        notifications.show({
          title: "Success",
          message: "Login Successful",
          color: successColor,
        });
        setTokenCoookie(data.payload.token);
        dispatch(
          setUserInfo({
            email: data.payload.email,
            firstname: data.payload.firstname,
            id: data.payload.id,
            lastname: data.payload.lastname,
            username: data.payload.username,
          })
        );
        router.push("/home");
      } else {
        notifications.show({
          message: data.message,
          color: errorColor,
        });
      }
    }
  }, [isError, isSuccess]);

  return (
    <div className="bg-black min-h-screen flex items-center justify-center">
      <div className="backdrop-blur-lg bg-white/10 border border-white/30 shadow-lg rounded-lg p-8 w-[30rem] text-white">
        <h1 className="text-4xl font-bold text-center mb-6">Admin Login</h1>
        <Formik
          initialValues={{ username: "", password: "" }}
          onSubmit={(values) => loginAdmin(values)}
        >
          {({ values, handleChange, handleBlur, handleSubmit }) => (
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Email"
                placeholder=""
                changed={handleChange}
                className="py-2 px-2 w-full outline-none text-black bg-white/20 border border-white/30 rounded-md backdrop-blur-sm"
                name="username"
                value={values.username}
                onBlur={handleBlur}
              />
              <div className="mt-6 relative w-full">
                <Input
                  placeholder=""
                  name="password"
                  changed={handleChange}
                  className="py-2 px-2 w-full outline-none text-black"
                  label="Password"
                  onBlur={handleBlur}
                  value={values.password}
                  type={showPassword ? "text" : "password"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[70%] transform -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? (
                    <AiOutlineEyeInvisible size={24} />
                  ) : (
                    <AiOutlineEye size={24} />
                  )}
                </button>
              </div>

              <button
                disabled={isLoading}
                type="submit"
                className="disabled:opacity-50 font-semibold bg-blue-400 px-5 py-2 w-full rounded-md flex justify-center items-center transition duration-300 hover:bg-blue-500"
              >
                {isLoading ? (
                  <div className="w-[1rem] py-1">
                    <Spinner />
                  </div>
                ) : (
                  "Login"
                )}
              </button>
            </form>
          )}
        </Formik>
      </div>
    </div>
  );
}
