import React, { useState } from 'react'
import GenderComponent from './GenderComponent';
import { Link } from 'react-router-dom';
import useSignup from '../../hooks/useSignup';

const SignUp = () => {
    const [inputs, setInputs] = useState({
        fullName: '',
        username: '',
        password: '',
        confirmPassword: '',
        gender: ''
    });

    const { loading, signup} = useSignup();
    
    const handleCheckboxChange =(gender) => {
       setInputs({ ...inputs, gender});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await signup(inputs);
        //console.log(inputs);
    }
  return (
    <div className='flex flex-col items-center justify-center min-w-96 mx-auto'>
<div className='w-full p-6 bg-gray-200 rounded-lg shadow-md bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-10'>
<h1 className='font-bold text-3xl text-center text-gray-300'>
 Sign Up<span className='text-blue-500 font-bold'> ChatApp</span>
</h1>
<form onSubmit={handleSubmit}>
<div>
    <label className='label p-2'>
      <span className='text-base label-text'>Full Name</span>
        </label>
         <input type='text' placeholder='Enter your full name' className='w-full input input-bordered h-10'
         value={inputs.fullName}
         onChange={(e) => setInputs({ ...inputs, fullName: e.target.value})}
         />
        </div>
        <div>
            <label className='label p-2'>
                <span className='text-base label-text'>Username</span>
            </label>
            <input type='text' placeholder='Enter username' className='w-full input input-bordered h-10'
            value={inputs.username}
            onChange={(e) => setInputs({ ...inputs, username: e.target.value})}/>
            </div>
            <div>
        <label className='label'>
                <span className='text-base label-text'>Password</span>
            </label>
            <input type='password' placeholder='Enter Password' className='w-full input input-bordered h-10'
            value={inputs.password}
            onChange={(e) => setInputs({ ...inputs, password: e.target.value})}/>

        </div>
        <div>
        <label className='label'>
                <span className='text-base label-text'>Confirm Password</span>
            </label>
            <input type='password' placeholder='Confirm Password' className='w-full input input-bordered h-10'
            value={inputs.confirmPassword}
            onChange={(e) => setInputs({ ...inputs, confirmPassword: e.target.value})}/>
        </div>

        <GenderComponent onCheckboxChange={handleCheckboxChange} selectedGender={inputs.gender}/>
        <Link to={"/login"} className='text-sm hover:underline hover:text-blue-600 mt-2 inline-block'>
            {"Already"} have an account?
            </Link>
        <div>
            <button className='btn btn-block btn-sm mt-2 border border-slate-700' disabled={loading}>
           {loading ? <span className="loading loading-spinner"></span> : "SignUp"}
           </button>
        </div>
</form>
</div>
    </div>
  )
}

export default SignUp;

//Starter Code
// import React from 'react'
// import GenderComponent from './GenderComponent';

// const SignUp = () => {
//   return (
//     <div className='flex flex-col items-center justify-center min-w-96 mx-auto'>
// <div className='w-full p-6 bg-gray-200 rounded-lg shadow-md bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-10'>
// <h1 className='font-bold text-3xl text-center text-gray-300'>
//  Sign Up<span className='text-blue-500 font-bold'> ChatApp</span>
// </h1>
// <form>
// <div>
//     <label className='label p-2'>
//       <span className='text-base label-text'>Full Name</span>
//         </label>
//          <input type='text' placeholder='Enter your full name' className='w-full input input-bordered h-10'/>
//         </div>
//         <div>
//             <label className='label p-2'>
//                 <span className='text-base label-text'>Username</span>
//             </label>
//             <input type='text' placeholder='Enter username' className='w-full input input-bordered h-10'/>
//             </div>
//             <div>
//         <label className='label'>
//                 <span className='text-base label-text'>Password</span>
//             </label>
//             <input type='password' placeholder='Enter Password' className='w-full input input-bordered h-10'/>

//         </div>
//         <div>
//         <label className='label'>
//                 <span className='text-base label-text'>Confirm Password</span>
//             </label>
//             <input type='password' placeholder='Confirm Password' className='w-full input input-bordered h-10'/>
//         </div>

//         <GenderComponent/>
//         <a href="#" className='text-sm hover:underline hover:text-blue-600 mt-2 inline-block'>
//             {"Already"} have an account?
//             </a>
//         <div>
//             <button className='btn btn-block btn-sm mt-2 '>SignUp</button>
//         </div>
// </form>
// </div>
//     </div>
//   )
// }

// export default SignUp;