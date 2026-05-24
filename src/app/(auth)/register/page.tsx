"use client";
import React from 'react'
import {useAuthStore} from '@/store/Auth'
function RegisterPage(){
    const {createAccount,login}=useAuthStore(); // in this createAccount there may be some of the processes going on i.e why the following code line is written
    const [isLoading,setIsLoading]=React.useState(false);
    const [error,setError]=React.useState("");

    // handling the submit
    const handleSubmit=async(e:React.FormEvent<HTMLFormElement>)=>{

        e.preventDefault(); // prevents the default action to happen

        // collect the data
        const formData= new FormData(e.currentTarget);
        const firstname=formData.get("firstname");
        const lastname=formData.get("lastname");
        const email=formData.get("email");
        const password=formData.get("password");

        // validate the data

        if(!firstname||!lastname||!email||!password){
            setError(()=>"Please fill out all the fields");
            return
        }

        // call the store where all the functionality do exsist
        setIsLoading(true);
        setError("");

        const response = await createAccount(
            `${firstname}${lastname}`,
            email?.toString(),
            password?.toString()
        )

        if(response.error){
            setError(()=>response.error!.message);
        }else{
            const loginResponse=await login(email.toString(),password.toString());
            if(loginResponse.error){
                setError(()=>loginResponse.error!.message);
            }
        }
        setIsLoading(()=>false);

    }
    return (
        // css and the form creating part 
        <div>
            {error&&(<p>{error}</p>)}
        </div>
    )
};

export default RegisterPage;