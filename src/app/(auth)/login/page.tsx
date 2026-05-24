"use client";
import React from 'react';
import {useAuthStore} from '@/store/Auth';
function LoginPage(){
    const {login}=useAuthStore();
    const [isLoading,setIsLoading]=React.useState(false);
    const [error,setError]=React.useState("");

    const handleSubmit=async(e:React.FormEvent<HTMLFormElement>)=>{ // it is async because we are talking to the database
        e.preventDefault();
        // step 1> collect data
            const formData=new FormData(e.currentTarget);
            const email=formData.get("email");
            const password=formData.get("password");


        // step2> validating the data
            if(!email||!password){
                setError(()=>"Please fill all fields")
                return;
            }

        //step3> handle loading and error
        setIsLoading(()=>true);
        setError(()=>" ");
        //step4> login from the store

        const loginResponse=await login (email.toString(),password.toString());
        if(loginResponse.error){
            setError(()=>loginResponse.error!.message)
        }

        setIsLoading(()=>false);
    }
    return(
        // css part and the form creating parts
        <div>LoginPage</div>
    )
};
export default LoginPage;