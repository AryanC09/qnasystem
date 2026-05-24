// this is used for establishing the coneection between the server and the appwrite
// making the server side to talk with the appwrite 
import env from "@/app/env";
// Client is a rope/instance is fetched from the appwrite
import {Avatars,Client,Databases,Storage,Users} from "node-appwrite";
const client=new Client();
client
    .setEndpoint(env.appwrite.endpoint)
    .setProject(env.appwrite.projectid)
    .setKey(env.appwrite.apikey);

const databases=new Databases(client);
const avatars=new Avatars(client);
const storage=new Storage(client);
const users=new Users(client);

export {client,databases,users,avatars,storage};