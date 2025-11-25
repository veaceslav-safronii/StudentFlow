'use client'
import './../styles/globals.css'
import Loading from "./loading"
import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
	const router = useRouter();

	const { register, handleSubmit, watch } = useForm({
		mode: "onChange"
	})

	const [responseMessage, setResponseMessage] = useState('');
	const [responseSuccess, setResponseSuccess] = useState(0);

	const [hydrated, setHydrated] = useState(false);
	const [showLoading, setShowLoading] = useState(true);

	const password = watch("password");

	useEffect(() => {
		// simulate loading for 1 second, then fade out
		const timer = setTimeout(() => {
			setShowLoading(false);
		}, 150);

		return () => clearTimeout(timer);
	}, []);

	useEffect(() => {
		setHydrated(true);
	}, []);

	if (!hydrated) {
		return <Loading />;
	}

	const onSubmit = async (data: any) => {
		console.log(data)

		console.log("email = " + data.email)
		console.log("pass = " + data.password)

		try {
			const response = await fetch('http://localhost:8080/api/login', {
				method: 'POST',
				headers: {
				  'Content-Type': 'application/json',
				},
				credentials: 'include',
				body: JSON.stringify(data)
			});

			if (response.ok) {
				const result = await response.json();
				console.log('Success:', result);
				setResponseMessage(result.message);
				setResponseSuccess(1);

				router.push('/#');
			} else {
				const errorData = await response.json();
				console.error('Error:', errorData);
				setResponseMessage(errorData.message);
				setResponseSuccess(0);
			}
		} catch (error) {
			console.error('Network error:', error);
			setResponseSuccess(0);
		}
	}

	return (
		<div className="flex w-full h-screen">
			<div
				className={`
					fixed inset-0 z-50 flex items-center justify-center bg-[#1C1D21] transition-opacity duration-500
					${showLoading ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
				`}
			>
				<div className="bg-[#925FE2] w-full h-full flex items-center justify-center">
				</div>
			</div>
			<div className="w-[30%]">
				<div>
					<div className="flex flex-col items-left justify-center h-screen w-full bg-[#1C1D21] px-10">
						<div className="font-bold text-5xl text-[#ffffff] pb-5">
							Login
						</div>
						<div className="font-normal text-base text-[#ffffffb3] pb-8">
							Enter your account details:
						</div>
						<form onSubmit={handleSubmit(onSubmit)} method='post'>
							<div className="relative z-0 pb-5.5">
								<input
									type="email"
									{...register("email")}
									id="email_field"
									className="block py-2.5 px-0 w-full text-sm text-[#ffffff67] bg-transparent border-0 border-b-2 border-[#ffffffb3] appearance-none dark:text-[#ffffffb3] dark:border-[#ffffff67] dark:focus:border-[#925FE2] focus:outline-none focus:ring-0 focus:border-[#925FE2] peer"
									placeholder="" />
								<label htmlFor="email_field" className="absolute font-thin text-base text-[#ffffffb3] dark:text-[#ffffff67] duration-250 transform -translate-y-6 scale-75 top-2 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-[#925FE2] peer-focus:dark:text-[#925FE2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">
									Email
								</label>
							</div>
							<div className="relative z-0 pb-5.5">
								<input
									type="password"
									{...register("password")}
									id="password_field"
									className="block py-2.5 px-0 w-full text-sm text-[#ffffff67] bg-transparent border-0 border-b-2 border-[#ffffffb3] appearance-none dark:text-[#ffffffb3] dark:border-[#ffffff67] dark:focus:border-[#925FE2] focus:outline-none focus:ring-0 focus:border-[#925FE2] peer"
									placeholder="" />
								<label htmlFor="password_field" className="absolute font-thin text-base text-[#ffffffb3] dark:text-[#ffffff67] duration-250 transform -translate-y-6 scale-75 top-2 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-[#925FE2] peer-focus:dark:text-[#925FE2] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">
									Password
								</label>
							</div>
							<div className="font-normal text-sm text-[#ffffff67] pb-8">
								<a href="https://google.com" className="cursor-pointer"> Forgot Password? </a>
							</div>

							{responseSuccess === 0 && ( <p className="text-[#ff5252] text-sm mb-5">{responseMessage}</p>)}
							{responseSuccess === 1 && ( <p className="text-green-500 text-sm mb-5">{responseMessage}</p>)}

							<button type="submit" className="w-full cursor-pointer text-white bg-[#925FE2] hover:bg-[#925FE2] focus:outline-none focus:ring-[#925FE2] font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-[#925FE2] dark:hover:bg-[#925FC2] dark:focus:ring-[#925FC2] duration-250">
								Login
							</button>
						</form>
						<form action="/register">
							<div className="flex items-center gap-4 pt-10 pb-5 text-[#ffffff67]">
								<span>Don't have an account?</span>
								<button
								className="cursor-pointer text-white bg-[#ffffff67] hover:bg-[#925FE2] focus:outline-none focus:ring-[#ffffff67] font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-[#ffffff67] dark:hover:bg-[#ffffff67] dark:focus:ring-[#ffffff67] duration-250">
									Sign Up
								</button>
							</div>
						</form>
					</div>
				</div>
			</div>
			<div className="w-[70%] bg-[#925FE2] overflow-hidden">
				<div className="w-full h-full bg-no-repeat bg-center bg-cover z-0 flex flex-col items-center justify-center"
					style={{ backgroundImage: "url('./login/images/illustration-background.svg')" }}
					aria-hidden="true">
					<div className="font-bold text-5xl text-white text-bold flex flex-col items-center justify-center">
						Welcome to
					</div>
					<div className="font-regular text-5xl text-white text-bold flex flex-row items-center justify-center leading-normal">
						<div className="font-medium mt-2">Student</div>
						<div className="font-[Agbalumo] text-[#392660] text-bold ml-2">Flow</div>
					</div>

					<div className="relative flex flex-row items-center justify-center mt-10 z-0">
						<img
						className="w-1/3 max-w-lg min-w-[420px] h-auto"
						src="./login/images/illustration.svg"
						alt="Foreground Illustration"
						/>
					</div>
				</div>
			</div>
		</div>
	)
}

