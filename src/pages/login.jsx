import { Form, Link, redirect,useActionData} from 'react-router';
import { getUser,loginUser, isLoggedIn } from '../utils/auth.js';
import plane from '../assets/plane.png';
import google from '../assets/Frame28.png';
import linkedin from '../assets/linkedinlogo.png';

export function loginLoader(){
    if(isLoggedIn()) 
        return redirect("/dashboard");
    return null;
}

export async function loginAction({request}){

    const formData = await request.formData();
    const email = formData.get('email');
    const password = formData.get('password');

    const user= getUser();

    if(!user || user.email !== email || user.password !== password){
        return {error: 'Invalid email or password'};
    }

    loginUser();

    return redirect('/dashboard');
}


export default function Login() {

    const actionData = useActionData();
  


      return(
        <div className="flex w-[700px] h-contain gap-0 bg-none">
            <div className='flex-1'>
                <img className='bg-cover bg-center h-full w-full' src={plane} alt="plane" />
            </div>
            <Form method='post' className='flex flex-1 p-5 bg-white gap-4 flex-col justify-center items-center ml-[-50px] border-none rounded-bl-[60px] '>
                <h1 className='font-bold text-2xl'>Login</h1>
                {actionData?.error && <p className='text-red-500'>{actionData.error}</p>}
                <div className='flex flex-col w-full'>
                    <label className='font-bold'>Email</label>
                    <input type="email" placeholder='john@example.com' name='email' className='
                    border border-gray-500 rounded-sm'  />
                </div>
                <div className='flex flex-col w-full'>
                    <label className='font-bold'>Password</label>
                    <input type="password" placeholder='********' name='password' className='
                    border border-gray-500 rounded-sm'  />
                </div>

                <button type='submit' className='text-center bg-[hsl(256,34%,48%)] text-white w-full rounded-sm p-2'>Login</button>

                <h2>Don't have an account? <Link to="/signup" className='text-[hsl(256,34%,48%)] '>Sign Up</Link></h2>

                <h1>OR</h1>
                <div className='flex gap-3 w-full items-center justify-around m-0 p-0'>
                    <button className='border rounded-sm flex flex-row text-[10px] p-2 gap-1 justify-center items-center'><img src={google} alt="Google" className='w-6 h-6' /> Continue with Google</button>
                    <button className='border rounded-sm flex flex-row text-[10px] p-2 gap-1 justify-center items-center'><img src={linkedin} alt="LinkedIn" className='w-6 h-6' /> Continue with LinkedIn</button>
                </div>
            </Form>
        </div>
    )
}

