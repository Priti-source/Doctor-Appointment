import User from "../models/UserSchema.js";
import Doctor from "../models/DoctorSchema.js"
import jwt  from "jsonwebtoken";
import bcrypt from "bcryptjs"

// const generateToken=user=>{
//   return jwt.sign({id:user._id,role:user.role},
//     process.env.JWT_SECRET_KEY,{
//       expiresIn:'30d',
//     }
// )}

// export const register = async (req, res) => {
//   const { email, password, name, role, gender, photo } = req.body

//   try {
//     let user = null

//     if (role === "patient") {
//       user = await User.findOne({ email })
//     } else if (role === "doctor") {
//       user = await Doctor.findOne({ email })
//     }

//     if (user) {
//       return res.status(400).json({ message: "User already exists" })
//     }

//     const salt = await bcrypt.genSalt(10)
//     const hashPassword = await bcrypt.hash(password, salt)

//     if (role === "patient") {
//       user = new User({
//         name,
//         email,
//         password: hashPassword,
//         gender,
//         role,
//         photo,
//       })
//     }

//     if (role === "doctor") {
//       user = new Doctor({
//         name,
//         email,
//         password: hashPassword,
//         gender,
//         role,
//         photo,
//       })
//     }

//     await user.save()

//     res.status(201).json({
//       success: true,
//       message: "User successfully created",
//     })
//   } catch (error) {
//     console.error(error)
//     res.status(500).json({
//       success: false,
//       message: "Internal server error",
//     })
//   }
// }


// export const login = async (req, res) => {
//   const {email} =req.body
//   try {
//     let user=null
//     const patient =await User.findOne({email})
//     const doctor=await Doctor.findOne({email})

//     if(patient){
//       user=patient
//     }
//     if(doctor){
//       user=doctor
//     }
//     //check if user exist or not
//     if(!user){
//       return res.status(404).json({message:"User not found"})
//     }
//     const isPasswordMatch=await bcrypt.compare(req.body.password, user.password)
//     if(!isPasswordMatch){
//       return res.status(400).json({status:false, message:"Invalid credentials"})
//     }
//     //get token 
//     const token=generateToken(user);

//     const {password, role, appointment, ...rest}=user._doc

//     res.status(200).json({status:true, message:"sucessful login", token, data:{...rest}, role});

//   } catch (error) {
//     res.status(500).json({status:false, message:"Failed to login"})

//   }
// };
export const register = async (req, res) => {
  const { email, password, name, role, gender, photo } = req.body;

  try {
    if (!password || password.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Password is required",
      });
    }

    let user = null;

    if (role === "patient") {
      user = await User.findOne({ email });
    } else if (role === "doctor") {
      user = await Doctor.findOne({ email });
    }

    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    if (role === "patient") {
      user = new User({
        name,
        email,
        password: hashPassword,
        gender,
        role,
        photo,
      });
    } else if (role === "doctor") {
      user = new Doctor({
        name,
        email,
        password: hashPassword,
        gender,
        role,
        photo,
      });
    }

    await user.save();

    res.status(201).json({
      success: true,
      message: "User successfully created",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET_KEY,
    { expiresIn: "30d" }
  );
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({
        status: false,
        message: "Email and password are required",
      });
    }

    const normalizedEmail = email.toLowerCase();

    // 🔎 First check in User collection
    let user = await User.findOne({ email: normalizedEmail }).select("+password");

    // 🔎 If not found, check in Doctor collection
    if (!user) {
      user = await Doctor.findOne({ email: normalizedEmail }).select("+password");
    }

    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    if (!user.password || user.password.trim() === "") {
      return res.status(400).json({
        status: false,
        message: "User password is invalid. Please register again.",
      });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);

    if (!isPasswordMatch) {
      return res.status(400).json({
        status: false,
        message: "Invalid credentials",
      });
    }

    const token = generateToken(user);

    const { password: pwd, ...rest } = user._doc;

    res.status(200).json({
      status: true,
      message: "Login successful",
      token,
      data: rest,
      role: user.role,
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);
    res.status(500).json({
      status: false,
      message: "Failed to login",
    });
  }
};

