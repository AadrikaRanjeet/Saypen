import Note from "../../models/Notes.js"

export async function getAllnotes(req,res){
    try{
      const notes=await Note.find().sort({createdAt:-1}) //newest first 
      res.status(200).json(notes)
    }
    catch(error){
      console.error("error in getAllNotes controller",error)
      res.status(500).json({message:"Internal server error"})
    }
}
export async function getNotebyID(req,res) {
  try {
    const note=await Note.findById(req.params.id);
    if(!note) return res.status(404).json({message:"Note not found!"})
      res.json(note)
  } catch (error) {
    console.error("error in getAllNotes controller",error)
    res.status(500).json({message:"Internal server error"})
  }
}
export async function createNotes (req, res){
   try {
    const {title,content}=req.body
    const newNote=new Note({title:title,content:content})
    const savedNote=await newNote.save();
    res.status(201).json(savedNote)
   } catch (error) {
     console.error("error in createNotes controller",error)
      res.status(500).json({message:"Internal server error"})
   }
};

export async function updateNotes(req,res){
    try {
        const {title,content}= req.body
       const updateNote= await Note.findByIdAndUpdate(req.params.id,{title,content})
       if(!updateNote) return res.status(404).json({message:"Note not found"});
       res.status(200).json({message:"Note updated successfully"});
    } catch (error) {
       console.error("error in UpdateNotes controller",error)
      res.status(500).json({message:"Internal server error"})
    }
}

export async function deleteNotes(req,res){
   try {
    const deleteNote=await Note.findByIdAndDelete(req.params.id);
    if(!deleteNote) return res.status(404).json({message:"Note not found"});
    res.status(200).json({message:"Note Deleted Successfully"})
   } catch (error) {
    console.error("Error in deleteNotes controller",error)
    res.status(500).json({message:"Internal server error"})
   }
    
}
