import { Router } from "express";
import { CreateBird, DeletBird, GetAllBirds, GetSpecBird, UpdateBird } from "../models/bird";

const router = Router()

router.get("/", async (req,res)=>{
    res.json(await GetAllBirds())
})

router.post("/createBird", (req, res)=>{
    if (CreateBird(req.body)){
        res.json(req.body)
    } else {
        res.send(false)
    }
})

router.post("/updateBird", async (req, res)=>{
    // body = {filter: {id: "lll"}, }
    const body = req.body
    res.json(await UpdateBird(body["filter"], body["updates"]))
})

router.get("/getBirdDetails/:id", async (req, res)=>{
    const bird = await GetSpecBird(req.params.id)
    res.json(bird)
})

router.get("/deleteBird/:id", async (req, res)=>{
    res.json(await DeletBird(req.params.id))
})

export default router 