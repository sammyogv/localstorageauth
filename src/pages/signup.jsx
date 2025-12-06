import { Form, Link, redirect, useActionData } from 'react-router';
import { saveUser,getUser, isLoggedIn } from '../utils/auth';
import plane from '../assets/plane.png';
import google from '../assets/Frame28.png';
import linkedin from '../assets/linkedinlogo.png';

export function signupLoader(){
    if(isLoggedIn())
        return redirect("/dashboard");
    if (getUser())
        return redirect("/");
    return null;
}


export async function signupAction({request}){
    const formData = await request.formData();

    const newuser = {
        email: formData.get('email'),
        password: formData.get('password'),
    }

    saveUser(newuser);

    return redirect('/');

}


export default function Signup() {

    const actionData = useActionData();

    return(
        <div className="flex w-[700px] h-contain gap-0 bg-none">
            <div className='flex-1'>
                <img className='bg-cover bg-center h-full w-full' src={plane} alt="plane" />
            </div>
            <Form method="post" className='flex flex-1 p-5 bg-white gap-4 flex-col justify-center items-center ml-[-50px] border-none rounded-bl-[60px] '>
                <h1 className='font-bold text-2xl'>Sign Up</h1>
                <div className='flex flex-col w-full'>
                    <label className='font-bold'>Name</label>
                    <input name='name' type="text" placeholder='John Doe' className='
                    border border-gray-500 rounded-sm'  />
                </div>
                <div className='flex flex-col w-full'>
                    <label className='font-bold'>Email</label>
                    <input name='email' type="email" placeholder='john@example.com' className='
                    border border-gray-500 rounded-sm'  />
                </div>
                <div className='flex flex-col w-full'>
                    <label className='font-bold'>Password</label>
                    <input name='password' type="password" placeholder='********' className='
                    border border-gray-500 rounded-sm'  />
                </div>


                <button type="submit" className='text-center bg-[hsl(256,34%,48%)] text-white w-full rounded-sm p-2'>Create Account</button>

                <h2>Already have an account? <Link to="/login" className='text-[hsl(256,34%,48%)] '>Log In</Link></h2>

                <h1>OR</h1>
                <div className='flex gap-3 w-full items-center justify-around m-0 p-0'>
                    <button className='border rounded-sm flex flex-row text-[10px] p-2 gap-1 justify-center items-center'><img src={google} alt="Google" className='w-6 h-6' /> Sign up with Google</button>
                    <button className='border rounded-sm flex flex-row text-[10px] p-2 gap-1 justify-center items-center'><img src={linkedin} alt="LinkedIn" className='w-6 h-6' /> Sign up with LinkedIn</button>
                </div>
            </Form>
        </div>
    )
}
