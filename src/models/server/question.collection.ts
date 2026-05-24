// stores the questions 
import {DatabasesIndexType, Permission, OrderBy} from "node-appwrite";
import {db,questionCollection} from "../name";
import {databases} from "./config";

const IndexType = DatabasesIndexType;
export default async function createQuestionCollection(){
    // create
    await databases.createCollection(
        db,
        questionCollection,
        questionCollection,
        [
            Permission.read("any"),
            // users can do all the crud operations on the questions database
            Permission.create("users"),
            Permission.update("users"),
            Permission.delete("users")
        ]);
        console.log("Question collection is created");

        // creating attributes and Indexes
        // a placeholder stating  that the task is started and continue doing other work
        await Promise.all([
            databases.createStringAttribute(db,questionCollection,"title",100,true),
            databases.createStringAttribute(db,questionCollection,"content",10000,true),
            databases.createStringAttribute(db,questionCollection,"authorId",50,true),
            databases.createStringAttribute(db,questionCollection,"tags",50,true,undefined,true),
            databases.createStringAttribute(db,questionCollection,"attachmentId",50,false)
        ]);

        console.log("Question Attributess created");

        // create Indexes
        await new Promise((resolve) => setTimeout(resolve, 5000));
        await Promise.all([
            databases.createIndex(
                db,
                questionCollection,
                "title",
                IndexType.Fulltext,
                ["title"],
                [OrderBy.Asc]
            ),
            databases.createIndex(
                db,
                questionCollection,
                "content",
                IndexType.Fulltext,
                ["content"],
                [OrderBy.Asc]
        
            )
        ]);
        console.log("Indexes created for question collection");
};