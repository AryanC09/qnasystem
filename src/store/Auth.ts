// import {create} from "zustand";
// import {immer} from "zustand/middleware/immer";
// import {persist} from "zustand/middleware";
// import {AppwriteException,ID,Models} from "appwrite";
// import {account} from "@/models/client/config";

// // based on upvotes and downvotes user would have a reputation

// export interface UserPrefs{
//     reputation:number,

// };

// interface IAuthStore{
//     // need to mention what all data would come up
//     session:Models.Session|null,// tells whether the user have an exsisting session or not
//     jwt:string|null,
//     user:Models.User<UserPrefs>|null
//     hydrated:boolean

//     setHydrated():void,
//     verifySession():Promise<void>,// returns a promise
//     login(
//         email:string,
//         password:string
//     ):Promise<{
//         sucess:boolean,
//         error?:AppwriteException|null
//     }>,// login methods logs a user in and return true/false depending upon the sucess or may return an error
//     createAccount(
//         name:string,
//         email:string,
//         password:string
//     ):Promise<{
//         success:boolean;
//         error?:AppwriteException|null
//     }>, // creates a user account similar to signup and returns true/false based upon the completion and error if things donot go as per the flow 

//     logout():Promise<void>

// };

// export const useAuthStore=create<IAuthStore>()(
//     persist(
//         immer((set)=>({
//             session:null,
//             jwt:null,
//             user:null,
//             hydrated:false,
//             setHydrated() {
//                 set({hydrated:true})
//             },

//             async verifySession() {
//                 try{
//                     const seesion=await account.getSession("current");// gives u the current user if these exsist ones 
//                     set({session});
//                 }
//                 catch(error){
//                     console.log(error);
//                 }
//             },

//             async login(email:string, password:string) {
//                 try{
//                     const session =await account.createEmailPasswordSession(email,password);
//                     const [user, {jwt}]=await Promise.all([
//                         account.get<UserPrefs>(),
//                         account.createJWT()
//                     ])
//                     if(!user.prefs?.reputation)await account.updatePrefs<UserPrefs>({
//                         reputation:0
//                     })
//                     set({session,user,jwt});
//                     return {sucess:true};
//                 }
//                 catch(error){
//                     console.log(error);
//                     return{
//                         sucess:false,
//                         error:error instanceof AppwriteException?
//                         error:null
//                     };
//                 }
//             },

//             async createAccount(name:string, email:string, password:string) {
//                 try{
//                     await account.create(ID.unique(),email,password,name);
//                     return({success:true});
//                 }
//                 catch(error){
//                     console.log(error);
//                     return{
//                         success:false,
//                         error:error instanceof AppwriteException?
//                         error:null
//                     };
//                 }
//             },

//             async logout() {
//                 try{
//                         await account.deleteSessions();
//                         set({session:null,jwt:null,user:null});
//                 }
//                 catch(error){
//                     console.log(error);
//                 }
//             },
//         })),// everytime you set a data add a variable immer will take care that a new state is created and the exsisting state is not mutated
//         {
//             name:"auth",
//             onRehydrateStorage(){
//                 return(state,error)=>{
//                     if(!error) state?.setHydrated()
//                 }
//             }
//         }
//     )
// )
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { persist } from "zustand/middleware";
import { AppwriteException, ID, Models } from "appwrite";
import { account } from "@/models/client/config";
 
export interface UserPrefs {
    reputation: number;
}
 
interface IAuthStore {
    session: Models.Session | null;
    jwt: string | null;
    user: Models.User<UserPrefs> | null;
    hydrated: boolean;
 
    setHydrated(): void;
    verifySession(): Promise<void>;
    login(
        email: string,
        password: string
    ): Promise<{
        success: boolean;
        error?: AppwriteException | null;
    }>;
    createAccount(
        name: string,
        email: string,
        password: string
    ): Promise<{
        success: boolean;
        error?: AppwriteException | null;
    }>;
 
    logout(): Promise<void>;
}
 
export const useAuthStore = create<IAuthStore>()(
    persist(
        immer((set) => ({
            session: null,
            jwt: null,
            user: null,
            hydrated: false,
 
            setHydrated() {
                set({ hydrated: true });
            },
 
            async verifySession() {
                try {
                    // FIX 1: was `seesion` (typo), corrected to `session`
                    const session = await account.getSession("current");
                    set({ session });
                } catch (error) {
                    console.log(error);
                }
            },
 
            async login(email: string, password: string) {
                try {
                    const session = await account.createEmailPasswordSession(email, password);
                    const [user, { jwt }] = await Promise.all([
                        account.get<UserPrefs>(),
                        account.createJWT(),
                    ]);
                    if (!user.prefs?.reputation)
                        await account.updatePrefs<UserPrefs>({ reputation: 0 });
                    set({ session, user, jwt });
                    // FIX 2: was `sucess` (typo), corrected to `success`
                    return { success: true };
                } catch (error) {
                    console.log(error);
                    // FIX 3: was `sucess` (typo), corrected to `success`
                    return {
                        success: false,
                        error: error instanceof AppwriteException ? error : null,
                    };
                }
            },
 
            async createAccount(name: string, email: string, password: string) {
                try {
                    await account.create(ID.unique(), email, password, name);
                    return { success: true };
                } catch (error) {
                    console.log(error);
                    return {
                        success: false,
                        error: error instanceof AppwriteException ? error : null,
                    };
                }
            },
 
            async logout() {
                try {
                    await account.deleteSessions();
                    set({ session: null, jwt: null, user: null });
                } catch (error) {
                    console.log(error);
                }
            },
        })),
        {
            name: "auth",
            onRehydrateStorage() {
                return (state, error) => {
                    if (!error) state?.setHydrated();
                };
            },
        }
    )
);