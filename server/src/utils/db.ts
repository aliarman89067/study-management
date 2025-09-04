import { Db, MongoClient } from "mongodb";
import "dotenv/config";

let db: Db;

const connect = async () => {
  try {
    const client = new MongoClient(process.env.MONGO_URI!);
    db = client.db();
  } catch (error) {
    console.log(error);
  }
};

connect();

const getUser = () => {
  const usersCollection = db.collection("user");
  return usersCollection;
};

export { db, getUser };
