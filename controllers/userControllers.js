const Users = require('../model/usersModel');


exports.getAllUsers = async (req, res) => {
    try {
        const users = await Users.find();
        res.status(200).json({
            message: 'Users fetched successfully',
            data: users || []
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error while fetching users',
            error: error.message
        });
    }
}

exports.addUser = async (req, res) => {
    try {``
        const { name, role, email, status } = req.body;
        
        const user = await Users.create({ name, role, email, status });
        let userData;
        if(user){
             userData = await Users.findOne({email});
        }
        
        
        res.status(201).json({
            message: 'User added successfully',
            data: userData
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error while adding user',
            error: error.message
        });
    }
}

exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, role, email, status } = req.body;
        const user = await Users.findByIdAndUpdate(id, { name, role, email, status }, { new: true });
        res.status(200).json({
            message: 'User updated successfully',
            data: user
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error while updating user',   
            error: error.message
        });
    }
}

exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await Users.findByIdAndDelete(id);
        res.status(200).json({
            message: 'User deleted successfully',
            data: user
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error while deleting user',
            error: error.message
        });
    }
}


//pagination api

exports.fetchPaginatedData= async(req, res)=>{
    try{
        const page = parseInt(req.params.page);
        const limit = parseInt(req.params.limit);

        const totalDocuments= await Users.countDocuments();

        const skip=(page-1)*limit;

        const totalPages=Math.ceil(totalDocuments/limit)

        const users = await Users.find().skip(skip).limit(limit);

        res.status(200).json({
            message: 'Users fetched successfully',
            data: {
                totalPages,
                users,
                page,
                totalDocuments
            }
        });



    }catch(error){
        res.status(500).json({
            message: 'Error while fetching users',
            error: error.message
        });
    }
}