import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { AppContext } from '../context/AppContext';

const RecuriterLogin = () => {
    const [state, setState] = useState("Login");
    const [name, setName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [image, setImage] = useState(false);
    const [isTextDataSubmited, setIsTextDataSubmited] = useState(false);

    // ✅ FIXED — Correct destructuring
    const { setShowRecruiterLogin } = useContext(AppContext);

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        if (state === "Sign Up" && !isTextDataSubmited) {
            setIsTextDataSubmited(true);
            return;
        }
    };
    useEffect(() => {
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = 'unset'
        }
    }, [])

    return (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 border border-gray-200 relative">

                {/* Close Icon */}
                <img
                    onClick={() => setShowRecruiterLogin(false)}
                    src={assets.cross_icon}
                    alt=""
                    className="absolute top-4 right-4 cursor-pointer w-4 h-4 opacity-70 hover:opacity-100 hover:scale-110 hover:drop-shadow-[0_0_6px_rgba(0,0,0,0.3)] transition-all duration-300"
                />

                <h2 className="text-2xl font-bold text-center mb-2">
                    Recruiter {state}
                </h2>

                <p className="text-gray-500 text-center mb-6">
                    Welcome back! Please sign in to continue
                </p>

                <form onSubmit={onSubmitHandler} className="space-y-5">

                    {/* SIGNUP STEP 2 */}
                    {state === "Sign Up" && isTextDataSubmited ? (
                        <div className="flex flex-col items-center gap-4 my-10">
                            <label htmlFor="image" className="cursor-pointer flex flex-col items-center justify-center">
                                <img
                                    className="w-20 h-20 rounded-full border-2 border-gray-300 shadow-sm hover:scale-105 transition-transform duration-300"
                                    src={image ? URL.createObjectURL(image) : assets.upload_area}
                                    alt="Upload"
                                />
                                <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
                            </label>
                            <p className="text-center text-gray-700 font-medium leading-tight">
                                Upload Company <br /> Logo
                            </p>
                        </div>
                    ) : (
                        <>
                            {state !== "Login" && (
                                <div className="flex items-center gap-3 border px-4 py-2 rounded-lg focus-within:ring-2 ring-blue-300">
                                    <img src={assets.person_icon} alt="" className="w-5 opacity-70" />
                                    <input
                                        onChange={(e) => setName(e.target.value)}
                                        value={name}
                                        type="text"
                                        placeholder="Company Name"
                                        className="w-full outline-none text-gray-700"
                                        required
                                    />
                                </div>
                            )}

                            <div className="flex items-center gap-3 border px-4 py-2 rounded-lg focus-within:ring-2 ring-blue-300">
                                <img src={assets.email_icon} alt="" className="w-5 opacity-70" />
                                <input
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email}
                                    type="email"
                                    placeholder="Enter Email"
                                    className="w-full outline-none text-gray-700"
                                    required
                                />
                            </div>

                            <div className="flex items-center gap-3 border px-4 py-2 rounded-lg focus-within:ring-2 ring-blue-300">
                                <img src={assets.lock_icon} alt="" className="w-5 opacity-70" />
                                <input
                                    onChange={(e) => setPassword(e.target.value)}
                                    value={password}
                                    type="password"
                                    placeholder="Enter Password"
                                    className="w-full outline-none text-gray-700"
                                    required
                                />
                            </div>
                        </>
                    )}

                    {state === "Login" && (
                        <p className="text-sm text-blue-600 my-4 cursor-pointer font-semibold">
                            Forgot Password?
                        </p>
                    )}

                    <button
                        type="submit"
                        className="w-full py-3 mt-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        {state === "Login"
                            ? "Login"
                            : !isTextDataSubmited
                                ? "Next"
                                : "Create Account"}
                    </button>
                </form>

                <p className="text-center text-gray-600 mt-4">
                    {state === "Login" ? (
                        <>
                            Don’t have an account?{" "}
                            <span
                                className="text-blue-600 cursor-pointer font-semibold"
                                onClick={() => {
                                    setState("Sign Up");
                                    setIsTextDataSubmited(false);
                                }}
                            >
                                Signup
                            </span>
                        </>
                    ) : (
                        <>
                            Already have an account?{" "}
                            <span
                                className="text-blue-600 cursor-pointer font-semibold"
                                onClick={() => {
                                    setState("Login");
                                    setIsTextDataSubmited(false);
                                }}
                            >
                                Login
                            </span>
                        </>
                    )}
                </p>

            </div>
        </div>
    );
};

export default RecuriterLogin;
