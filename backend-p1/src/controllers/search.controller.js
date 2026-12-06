import {paper} from "../datamodels/papers.model.js";

const searchpapers= async function(req,res){
    try{
        const papersearched = req.query.papersearch;
        if(!papersearched){
            return res.status(400).json({
                error: "Paper search query is required"
            });
        }
        const papers = await paper.find({
            $or: [
                {course_name: {$regex: papersearched, $options: 'i'}},
                {course_code: {$regex: papersearched, $options: 'i'}}
            ]
        })
        return res.status(200).json({
            success: true,
            data: papers
        });
    }
    catch(error){
        res.status(500).json({
            error: error.message
        });
    }
}
export {searchpapers};