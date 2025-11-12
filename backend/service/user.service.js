import {User} from "../model/user.schema.js";


async function saveUser(name,password,email){
    return await User.create({
        name:name,
        password:password,
        email:email
    })
}

async function findUserById(userId) {
    return await User.findById(userId);
}

async function findUserByEmail(email){
    return await User.findOne({email:email});
}


export const userService={
    saveUser,
    findUserById,
    findUserByEmail
}