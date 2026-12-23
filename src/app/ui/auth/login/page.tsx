'use client'


import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import Link from 'next/link'
import useNavigate from 'next/navigation'
import {useRouter} from 'next/navigation'
import {getUserData} from '@/context/user.data'


import {
    User,
    Mail,
    Lock,
    ArrowRight,
    ShieldCheck,
    Sparkles
} from 'lucide-react'

type Props = {}

const Page = (props: Props) => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const router = useRouter();

  
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        try {
            const data = await axios.post('http://localhost:3000/api/auth/login', {
                email: email,
                password: password
            })
            getUserData(data.data)
            router.push('/ui/dashboard')
        } catch (err) {
            console.log(err)
        }

    }

    return (
        <div className="min-h-screen bg-[#f5f5f5] text-black flex items-center justify-center p-5">
            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="bg-black text-white p-2 rounded-xl">
                        <Sparkles size={22} />
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight">
                        MONO<span className="font-light">FORM</span>
                    </h2>
                </div>

                {/* Registration Card */}
                <div className="bg-white border border-gray-200 rounded-2xl p-7 sm:p-9 shadow-[8px_8px_30px_rgba(0,0,0,0.06)]">

                    <div className="mb-8">
                        {/* <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-[3px] mb-3">
                            <span className="w-6 h-[1px] bg-black"></span>
                            Get Started
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight mb-2">
                            Create Account
                        </h1> */}

                        <p className="text-gray-500 text-sm">
                            Welcome! Please enter your details to get started.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit}>

                        {/* name
                        <div className="mb-5">
                            <label className="text-sm font-semibold mb-2 block">
                                name
                            </label>

                            <div className="flex items-center border border-gray-300 rounded-lg px-3 transition-all focus-within:border-black focus-within:ring-1 focus-within:ring-black">
                                <User size={18} className="text-gray-400" />

                                <input
                                    onChange={(e) => setName(e.target.value)}
                                    type="text"
                                    name="name"
                                    placeholder="Enter your name"
                                    className="w-full py-3 px-3 outline-none text-sm bg-transparent placeholder:text-gray-400"
                                />
                            </div>
                        </div> */}

                        {/* Email */}
                        <div className="mb-5">
                            <label className="text-sm font-semibold mb-2 block">
                                Email Address
                            </label>

                            <div className="flex items-center border border-gray-300 rounded-lg px-3 transition-all focus-within:border-black focus-within:ring-1 focus-within:ring-black">
                                <Mail size={18} className="text-gray-400" />

                                <input
                                    onChange={(e) => setEmail(e.target.value)}
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    className="w-full py-3 px-3 outline-none text-sm bg-transparent placeholder:text-gray-400"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="mb-6">
                            <label className="text-sm font-semibold mb-2 block">
                                Password
                            </label>

                            <div className="flex items-center border border-gray-300 rounded-lg px-3 transition-all focus-within:border-black focus-within:ring-1 focus-within:ring-black">
                                <Lock size={18} className="text-gray-400" />

                                <input
                                    onChange={(e) => setPassword(e.target.value)}
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    className="w-full py-3 px-3 outline-none text-sm bg-transparent placeholder:text-gray-400"
                                />
                            </div>

                            <p className="text-xs text-gray-400 mt-2">
                                <ShieldCheck size={13} className="inline mr-1" />
                                Keep your password secure.
                            </p>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full bg-black text-white py-3.5 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition-all active:scale-[0.98]"
                        >
                           log in 
                            <ArrowRight size={18} />
                        </button>

                    </form>

                    {/* Divider */}
                    {/* <div className="flex items-center gap-3 my-6">
                        <div className="h-px bg-gray-200 flex-1"></div>
                        <span className="text-xs text-gray-400 uppercase tracking-wider">
                            Or continue with
                        </span>
                        <div className="h-px bg-gray-200 flex-1"></div>
                    </div> */}

                    {/* Login */}
                    <p className="text-center text-sm text-gray-500 mt-7">
                        Already have an account?
                        {/* <a
                            href="/register"
                            className="text-black font-bold ml-1 hover:underline"
                        >
                            register here
                        </a> */}

                        <Link
                            href="/ui/auth/register"
                            className="text-black font-bold ml-1 hover:underline"
                        >
                            register here
                        </Link>
                    </p>

                </div>

                {/* Footer */}
                <p className="text-center text-xs text-gray-400 mt-6">
                    © 2026 MONOFORM. All rights reserved.
                </p>

            </div>
        </div>
    )
}

export default Page
