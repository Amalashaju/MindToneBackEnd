const users = require('../model/userModel')

const jwt = require('jsonwebtoken')

 exports.registerController = async (req, res) => {
    const { username, email, password } = req.body
    console.log(username, email, password);
    

    try{
        const  existingUser = await users.findOne({email})

        if(existingUser){
            res.status(409).json('User already exist')
        }
        else{
            const newUser = new users({
                username,
                email,
                password
            })
            await newUser.save()
            res.status(200).json(newUser)
        }

    }catch(error){
        res.status(500).json(error)
    }


}


exports.loginController = async (req, res) => {
    const { email, password } = req.body
    console.log(email, password);

    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            if (existingUser.password == password) {
                const token = jwt.sign({ userMail: existingUser.email }, 'secretkey')
                res.status(200).json({ existingUser, token })
            }
            else {
                res.status(401).json('incorrect pass')
            }

        }
        else {
            res.status(404).json('incorrect email')
        }

    } catch (error) {
        res.status(500).json(error)

    }
}


