const  { UserModal } = require('../models/user');
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
/*
router.post('/signup', async (req, res)=>{
    const {name, phone, email, password} = req.body;
    try{
        const existingUser = await UserModal.findOne({email:email});
        if(!existingUser){
            res.status(400).json({msg: "User alraedy exist"})
        }

        const hashPassword = await bcrypt.hash(password, 10);
        const result = await UserModal.create({
            name:name,
            email:email,
            phone:phone,
            password:hashPassword
        });

        const token = jwt.sign({email:result.email, id: result._id}, process.env.JSON_WEB_TOKEN_SECRETE_KET);
        res.status(200).json({
            user:result,
            token:token
        })

    }catch(error){
        console.log(error);
        res.status(500).json({msg:"Something went wrong"});

    }
})
*/
// signup route — corrected
router.post('/signup', async (req, res) => {
  const { name, phone, email, password } = req.body;

  // basic validation
  if (!name || !email || !password) {
    return res.status(400).json({ msg: "name, email and password are required" });
  }

  try {
    // make sure we check existence correctly
    const existingUserEmail = await UserModal.findOne({ email });
    const existingUserPhone = await UserModal.findOne({ phone });
    if (existingUserEmail ) {
      return res.status(400).json({ status:false, msg: "User already exists" }); // <- return to stop execution
    }
    if (existingUserPhone ) {
      return res.status(400).json({ status:false, msg: "User already exists" }); // <- return to stop execution
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const result = await UserModal.create({
      name,
      email,
      phone,
      password: hashPassword
    });

    // use a clear env var name; change if your env var is different
    const secret = process.env.JWT_SECRET || process.env.JSON_WEB_TOKEN_SECRETE_KET;
    if (!secret) {
      console.error("JWT secret not configured in env (JWT_SECRET)");
      return res.status(500).json({ msg: "Server configuration error" });
    }

    const token = jwt.sign(
      { email: result.email, id: result._id },
      secret,
      { expiresIn: '7d' } // optional: set token expiry
    );

    return res.status(201).json({ user: result, token });

  } catch (error) {
    console.error("Signup error:", error);
    return res.status(500).json({ status:false, msg: "Something went wrong" });
  }
});


router.post('/signin', async (req, res)=>{
    const {email, password} = req.body;

    try{
        
        const existingUser = await UserModal.findOne({email:email});
        if(!existingUser){
            return res.status(400).json({msg: "User Not Found"});
        }
        const matchPassword = await bcrypt.compare(password, existingUser.password);
        if(!matchPassword){
            return res.status(400).json({msg: "Invalid Credential"});
        }

        const secret = process.env.JWT_SECRET || process.env.JSON_WEB_TOKEN_SECRETE_KET;
        if (!secret) return res.status(500).json({ msg: "Server configuration error" });
        const token = jwt.sign({email:existingUser.email, id: existingUser._id}, secret, { expiresIn: '7d' });
        return res.status(200).json({
            user:existingUser,
            token:token,
            msg:"user authenticated"
        })



        
    }catch(error){
        console.log(error);
        res.status(500).json({msg:"Something went wrong"});
    }

})

router.get('/', async (req, res)=>{
    const userList = await UserModal.find();
    if(!userList){
        res.status(500).json({
            success:false
        })
        
    }
    res.send(userList);
})
/*
router.get('/:id', async (req, res)=>{
    const user = await UserModal.findById(req.params.id);
    if(!user){
        res.status(500).json({
            msg:"The user with given ID is not found"
        })
        
    }
    res.status(200).send(user);
})*/
router.get('/:id', async (req, res) => {
    try {
        const user = await UserModal.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                msg: "User with given ID was not found"
            });
        }

        return res.status(200).json(user);

    } catch (error) {
        return res.status(500).json({
            msg: "Server error",
            error: error.message
        });
    }
});


router.delete('/:id', async (req, res)=>{
     UserModal.findByIdAndDelete(req.params.id).then(user =>{
        if(user){
            return res.status(200).json(
                {
                    success: true,
                    msg:"The user is deleted"
                })
        }else{
            return res.status(404).json(
                {
                    success: false,
                    msg:" User not found"
                })


        }
     }).catch(error=>{
        return res.status(500).json({
            success:false,
            error:error
        })
     })
    
    
    
})

router.get('/get/count', async (req, res) => {
  try {
    const userCount = await UserModal.countDocuments();

    res.status(200).json({
      success: true,
      userCount: userCount
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

router.put('/:id', async (req, res) => {
    const {name, phone, email, password} = req.body;
    const userExist = await UserModal.findById(req.params.id);
    let newPassword;
    if(req.body.password){
        newPassword = bcrypt.hashSync(req.body.password, 10)
    }else{
        newPassword=userExist.passwordHash;
    }
    const user = await UserModal.findByIdAndUpdate(req.params.id,
        {
            name:name,
            phone:phone,
            email:email,
            password:newPassword
        },
        {
            new:true
        }
    )
    if(!user)
        return res.status(400).send('the user cant be updated')
        res.send(user);
    
       
});
    

module.exports =  router;
