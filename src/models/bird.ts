import {MongoClient} from "mongodb"
import config from "../config"
import { Bird } from "../controllers/bird"

const client = new MongoClient(config.mongoDb.uri())
const dbName = "birds"
const birdCollection = "birdDetails"

export async function connect() {
    await client.connect()
}

export function GetAllBirds () {
    return client.db(dbName).collection(birdCollection).find().toArray()
}

export function CreateBird (data: Bird) {
    try {
        client.db(dbName).collection(birdCollection).insertOne(data)
    } catch (error: unknown) {
        console.log(error)
        return false
    }
    return true
}

export async function GetSpecBird(id: string) {
    try {
        return await client.db(dbName).collection(birdCollection).findOne({id: id})
    } catch (err: unknown) {
        return false
    }
}

export async function UpdateBird(filter: {id: string}, updates: any){
    try {
        return await client.db(dbName).collection(birdCollection).updateOne(filter, {$set: updates})
    } catch (err: unknown) {
        return false
    }
}

export function DeletBird(id: string) {
    try {
        return client.db(dbName).collection(birdCollection).deleteOne({id: id})
    } catch (err: unknown) {
        return false
    }
}