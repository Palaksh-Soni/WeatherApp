import Location from "../models/Location.js";

async function getLocations(req, res) {
    try{
        const locations = await Location.find({ user: req.session.userId });
        return res.status(200).json({location: locations});
        
    } catch(err) {
        console.log(err);
        return res.status(500).json({message: "server error"});
    }
    
}

async function addLocation(req, res) {
    const {city, country, latitude, longitude, timezone} = req.body;
    const id = req.session.userId;
    try{
        const savedLocation = await Location.create({
            user: id,
            city,
            country,
            latitude,
            longitude,
            timezone
        });
        return res.status(201).json({savedInfo: savedLocation});
    } catch(err) {
         if (err.code === 11000) {
            return res.status(409).json({
                message: "Location already saved"
            });
        }
        console.log(err);
        return res.status(500).json({message: "server error"});
    }

}

async function deleteLocation(req, res) {
    const id = req.params.id;
    try{
        const deletedLoc = await Location.findOneAndDelete({_id: id, user: req.session.userId});
        if(deletedLoc  === null) {
            return res.status(404).json({message: "Location doesnt exist"});
        }
        return res.status(200).json({deletedLocation: deletedLoc});
    } catch(err) {
        return res.status(500).json({message: "server error"});
    } 
}

export {getLocations, addLocation, deleteLocation};