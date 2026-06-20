const express = require('express');
const path = require('path');

const router = express.Router();


router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,'..','login.html'));
});

router.post('/login',(req,res)=>{
    console.log(req.body);
     res.json({
        message: `Login successful, welcome ${req.body.email} ${req.body.password}`
    });
})

module.exports = router;