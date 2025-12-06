
import { redirect, useLoaderData, Form } from "react-router"
import { getUser, isLoggedIn, logoutUser } from "../utils/auth.js"

export function logoutAction(){
    logoutUser();
    return redirect('/');
}

export function dashboardLoader() {

    const user= getUser();
    const loggedIn = isLoggedIn();

    if(!user || !loggedIn){
        return redirect('/');

    }

    return(user)
}

export default function Dashboard() {

    const user= useLoaderData();

    return(

        <>
            <h1>Welcome to your dashboard {user.email}</h1>
            <Form method="post" action="/logout">
                <button type="submit" className="bg-red-500 text-white p-2 rounded-sm mt-4">Logout</button>
            </Form>
        </> 
    )
}



