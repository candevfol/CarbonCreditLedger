import Details from "../utils/model/Details.model.js";
import crypto from 'crypto';
import HashToId from "../utils/model/HashToId.model.js";

const createRecord = async (req, res) => {
    const {project_name, registry, vintage, quantity} = req.body;

    if(!project_name || !registry || !vintage || !quantity){
        return res.status(404).send({message:"All fields are mandatory"});
    }

    try{
        const data = `${project_name}|${registry}|${vintage}|${quantity}`;
        const hashCreated = crypto.createHash('sha256').update(data).digest('hex');
        
        const existing = await HashToId.findOne({ where: { hash: hashCreated } });
        if (existing) {
            return res.status(409).send({ message: "Provided input must be unique" });
        }

        const detailsRecord = await Details.create({
            project_name,
            registry,
            vintage,
            quantity,
          }); 
      
          await HashToId.create({
            hash: hashCreated,
            corr_key: detailsRecord.id 
          });

          return res.status(201).json({ message: "Record created successfully", detailsRecord, hash: hashCreated });
        
    }
    catch(e){
        console.error("Error occured" + e);
        res.status(501).send({message:"Something went wrong"})
    }
}

const retireRecord = async(req,res) => {

  try{

  
    const id = req.params.id;
    const recordHash = await HashToId.findOne({where: { hash : id }})
    if(!recordHash){
      return res.status(404).send({message:"id doesnot exist in db"});
    }

    const data = await HashToId.create({
      hash: recordHash.dataValues.hash,
      corr_key: recordHash.dataValues.id, 
      status:'retired'
    });

    return res.status(201).json({ message: "Record updated successfully", data});
  }

  catch(e){
    console.error("Error occured" + e);
    res.status(501).send({message:"Something went wrong"})
  }


}

const getRecord = async(req,res) => {
    try{
      const id = req.params.id;
      const recordHash = await HashToId.findAll({where: { hash : id }})
      if(recordHash.length===0){
        return res.status(404).send({message:"id doesnot exist in db"});
      }

      return res.status(201).json({ message: "Record updated successfully", recordHash});
    }
    catch(e){
      console.error("Error occured" + e);
      res.status(501).send({message:"Something went wrong"})
    }
}

export {createRecord, retireRecord, getRecord}