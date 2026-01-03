const User=require('../model/User');

const createUser = async (req, res) => {
  const { name, email } = req.body;
  await User.create({ name, email });
  res.redirect('/users');
};

 const deleteUser=async(req,res)=>{
  
  try{
    const userId=req.params.id;
    await User.findByIdAndDelete(userId);
    res.redirect('/users')
    }catch(err){
        console.error(err);
        res.status(500).send("An error occured");
    }
}

const getUsers=async(req,res)=>{
    const users= await User.find();
    res.render('index',{users});
}



const getAddUsersPage = (req, res) => {
  res.render('add');
};

module.exports={createUser,getAddUsersPage,deleteUser,getUsers};