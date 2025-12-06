// this is to save user to local storage after signup or login

import Login from "../pages/login";

export function saveUser(user){
    localStorage.setItem('user', JSON.stringify(user));

}


// get the user from local storage

export function getUser(){
    return JSON.parse(localStorage.getItem('user'));

}

//check login
export function isLoggedIn(){
    return !!localStorage.getItem('loggedIn');

}

export function loginUser(){
    localStorage.setItem('loggedIn', 'true');
}

//logout function
export function logoutUser(){
    
    localStorage.removeItem('loggedIn');
}

