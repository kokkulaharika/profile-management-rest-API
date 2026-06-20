const express = require('express');
const path = require('path');
const fs = require('fs');
const { error } = require('console');

const router = express.Router();

// GET req for getting all profiles
router.get('/profile', (req, res) => {
    fs.readFile(path.join(__dirname,'..','database','datamock.json'),'utf-8',(err,data)=>{
        if (err) throw err;
        const getprofile = JSON.parse(data);
        res.json(getprofile);
    })
});

// GET req for getting the profile by id
router.get('/profile/:id', (req, res) => {
    let selectedID = parseInt(req.params.id);
    fs.readFile(
        path.join(__dirname, '..', 'database', 'datamock.json'),'utf-8',(err, data) => {
            if (err) throw err;
            let profiles = JSON.parse(data);
            let selectedProfile = profiles.find(profile =>
                profile.id === selectedID
            );
             if (!selectedProfile) {
            return res.status(404).json({
                message: 'Profile not found'
            });
        }

        res.json(selectedProfile);
    });
        }
    );
    


// PUT request for updating exisiting data
router.put('/profile/:id', (req, res) => {
    const profileID = parseInt(req.params.id);
    fs.readFile(path.join(__dirname,'..','database','datamock.json'),'utf-8',(err,data) =>{
        if(err) throw error;
        const profiles = JSON.parse(data);
        const profile = profiles.find(p=>p.id === profileID)
        if (profile){
            profile.first_name = req.body.first_name;
            profile.last_name = req.body.last_name;
            profile.email = req.body.email;
        }
        else{
            res.status(404).send("User not found")
        }
        fs.writeFile(path.join(__dirname, '..', 'database', 'datamock.json'),JSON.stringify(profiles, null, 2),(err) => {
        if (err) {
            return res.status(500).send('Error writing file');
        }
        res.json(profile);
    }
);
    })
})

// POST req for creating new profile
router.post('/profile',(req,res) => {
    fs.readFile(path.join(__dirname,'..','database','datamock.json'),'utf-8',(err,data) => {
        if(err) throw err;
        const profiles = JSON.parse(data)
        const newprofile = {
            id: profiles.length + 1,
            first_name: req.body.first_name,
            last_name: req.body.last_name,
            email: req.body.email
        };
        profiles.push(newprofile);
        fs.writeFile(
        path.join(__dirname,'..','database','datamock.json'),
        JSON.stringify(profiles, null, 2),
        (err) =>{
            if (err) throw err;
            res.status(201).json(newprofile);
        }
    )
    })
});

//PATCH
router.patch('/profile/:id', (req, res) => {
    const selectedID = parseInt(req.params.id);
    fs.readFile(path.join(__dirname, '..', 'database', 'datamock.json'),'utf-8',(err, data) => {
            if (err) throw err;
            const profiles = JSON.parse(data);
            const profile = profiles.find(
                p => p.id === selectedID
            );

            if (!profile) {
                return res.status(404).json({
                    message: 'Profile not found'
                });
            }
            Object.assign(profile, req.body);
            fs.writeFile(
                path.join(__dirname, '..', 'database', 'datamock.json'),
                JSON.stringify(profiles, null, 2),
                (err) => {
                    if (err) throw err;
                    res.json({
                        message: 'Profile patched successfully',
                        updatedProfile: profile
                    });
                }
            );
        }
    );
});

// DELETE
router.delete('/profile/:id', (req, res) => {
    const selectedID = parseInt(req.params.id);
    fs.readFile(
        path.join(__dirname, '..', 'database', 'datamock.json'),'utf-8',(err, data) => {
            if (err) throw err;
            const profiles = JSON.parse(data);
            const profile = profiles.find(
                p => p.id === selectedID
            );
            if (!profile) {
                return res.status(404).json({
                    message: 'Profile not found'
                });
            }

            const updatedProfiles = profiles.filter(
                p => p.id !== selectedID
            );

            fs.writeFile(
                path.join(__dirname, '..', 'database', 'datamock.json'),
                JSON.stringify(updatedProfiles, null, 2),
                (err) => {
                    if (err) throw err;
                    res.json({
                        message: 'Profile deleted successfully',
                        deletedProfile: profile
                    });
                }
            );
        }
    );
});
module.exports = router;