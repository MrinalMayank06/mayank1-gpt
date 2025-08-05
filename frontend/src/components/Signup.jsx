import axios from 'axios';
import { Eye } from 'lucide-react';
import React, { useState } from 'react';
import { data, useNavigate } from 'react-router-dom';

function Signup() {



    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
    })
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()


    const handleChange = (e) => {
        const value = e.target.value
        const name = e.target.name

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSignup = async () => {
        setLoading(true)
        setError("")
        try {
            const { data } = await axios.post(
                "http://localhost:4002/api/v1/user/signup", {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                password: formData.password,
            }, {
                withCredentials: true
            })
            alert(data.message || "signUp Succeeded")
               navigate("/login")
        } catch (error) {
            const msg =  error?.response?.data?.errors || "signup Failed"
            setError(msg)
        }
        finally {
           setLoading(false)
        }
    };


    return (
        <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-500 via-black-800 to-slate-900 overflow-hidden">
            {/* Background Lines */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="w-full h-full animate-pulse bg-[radial-gradient(circle,_#ffffff1a,_transparent_40%)] bg-repeat-round opacity-60"></div>
            </div>

            {/* Signup Card */}
            <div className="z-10 w-full max-w-md p-8 bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 animate-fade-in">
                <h2 className="text-3xl font-bold text-white text-center mb-6 animate-slide-up">Sign Up</h2>

                <form className="space-y-5">
                    <div>
                        <input
                            type="text"
                            name="firstName"
                            placeholder="First Name"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full p-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            name="lastName"
                            placeholder="Last Name"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full p-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <div>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full p-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                        />
                    </div>

                    <div className="relative">
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full p-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-gray-300   focus:ring-2 focus:ring-purple-500"
                        />
                        <span className="right-3 top-3 text-gray-400 absolute"><Eye size={18} /></span>
                    </div>

                    {/* Error Message */}
                    {error && <span className="text-xl  font-bold text-red-400">{error}</span>}

                    {/* Terms */}
                    <p className="text-xs text-white/70">
                        By signing up, you agree to our <a href="#" className="underline">Terms of Use</a> and <a href="#" className="underline">Privacy Policy</a>.
                    </p>

                    {/* Button */}
                    <button
                        onClick={handleSignup}
                        disabled={loading}
                        type="submit"
                        className="w-full bg-orange-900 hover:bg-purple-900 text-white font-bold py-2 px-4 rounded-xl transition duration-300 ease-in-out"
                    >
                        {loading? "signing .. ": "Signup"}
                    </button>

                    {/* Login Link */}
                    <p className="text-sm text-white/80 mt-4 text-center">
                        Already Registered? <a href="/login" className="text-purple-300 underline">Login</a>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Signup;
