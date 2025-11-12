import express from "express";
import {getAllnotes,createNotes,updateNotes,deleteNotes,getNotebyID} from "../controllers/notesController.js"

const router=express.Router();

router.get("/",getAllnotes);
router.get("/:id",getNotebyID);
router.post("/",createNotes );
router.put("/:id",updateNotes);
router.delete("/:id",deleteNotes);

export default router;