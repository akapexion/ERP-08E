import React from 'react'

const Login = () => {
    return (
        <>

            <div className='border border-gray-300 w-[300px] p-5 justify-self-center mt-[200px]'>
                <form>
                    <input type="email" className='border p-2 text-sm border-gray-300 w-[100%] mb-3' placeholder='Email' />
                    <input type="password" className='border p-2 text-sm border-gray-300 w-[100%] mb-3' name="" id="" placeholder='Password' />

                    <button className='border border-gray-300 p-3 w-[100%]'>Login</button>
                </form>
            </div>

        </>
    )
}

export default Login