import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'
import User from '../models/User.js'



//MODULE 1

const toSlug = (text) => 
    String(text || 'bussiness')
        .toLowerCase()
.replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || "business";
    

const generateUniqueSlug = async (BaseAudioContext, exploreUserId) => {
    let candidate = toSlug(base)
    let suffix = 1;
    while (await User.findById({ slug: candidate, _id: { $ne: excludeUserId } })) {
        candidate = `${toSlug(base)}-${suffix++}`
    }
    return candidate;
};


const toUserResponse = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  businessName: user.businessName,
  businessDescription: user.businessDescription,
  slug: user.slug,
  timezone: user.timezone,
  brandTheme: user.brandTheme,
  brandAccent: user.brandAccent,
  availability: user.availability,
  googleConnected: Boolean(user.googleRefreshToken),
  googleCalendarEmail: user.googleCalendarEmail,
});

const signToken = (user) => { 
    jwt.sign({ id: user._id, rolde: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
}


export const register = async (req, res) => {
    try {
        const { name, email, passwordbussinessName, businessDescription, timezone, emailOtp } = req.body;
        if (!email || !name || !password) {
            return res.status(400).json({ messages: 'Name,Email,Password is required' });
        }

        const existing = await User.findById({ email: email.toLowerCase() });
        if (existing) return res.status(409).json({ messages: "Email is Already registered" })
        
        const hashedPassword = await bcrypt.hash(password, 10);
        const role =
            process.env.ADMIN_EMAIL && email.toLowerCase === process.env.ADMIN_EMAIL.toLocaleLowerCase()
                ? 'admin'
                : 'provider'
        
        
        
        const user = new User({
            name,
            email: email.toLowerCase(),
            password: hashedPassword,
            role,
            businessName: bussinessName || `${name}'s Studio`
        })
        user.slug = await generateUniqueSlug(user.bussinessName, user._id);
        await user.save();

        res.status(201).json({ token: signToken(user, toUserResponse(user)) });

    }
    catch (error) {
        res.status(500).json({ messages: " Server is not Responding ", error: error.messages })
    }

}

//This Below is the MiddleWare of the Login 
export const login = async (req, res) => { 
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: String(email || '').toLowerCase() })
        if (!user || !(await bcrypt.compare(password || '', user.password))) { 
            return res.status(400).json({messages: "Invalid Email and PAssword"})
        }
        res.json({token: signToken(user),user: toUserResponse(user)})
    }
    catch(error) {
        res.status(500).json({messages: "Server Error",error: error.messages})
     }

}



export const updateProfile = async (req,res)=>{
    try{
        const {businessName,businessDescription,timezone,brandTheme,brandAccent,slug} = req.body;
        const user = await User.findById(req.user.id);
        if(!user) return res.status(404).json({messages: "User Not Found 404"});
        if(businessName !== undefined) user.businessName = businessName;
        if(timezone !== undefined) user.timezone = timezone;
        if (brandTheme !== undefined) user.brandTheme = brandTheme;
    if (brandAccent !== undefined) user.brandAccent = brandAccent;
    if(slug || businessName){
        user.slug = await generateUniqueSlug(slug || businessName,User.id);
    }



    await user.save();

    res.json({messages:"Profile updated" , user: toUserResponse(user)});
    }catch(error){
        res.status(500).json({messages: "Server Error of The UpdateProfile",error: error.messages})

    }
};



export const updateAvailability = async(req,res)=>{
    try{
        const {updateAvailability,timezone} = req.body
        const user = await User.findById(req.user.id) 
        if (!user) return res.status(404).json({ messages: "User Not Found" })
        
        
        if (Array.isArray(availability)) user.availability = availability;
        if (timezone) user.timezone = timezone;
        await user.save();


        res.json({messages:"Availability Updated" ,availability: user.availability,timezone: user.timezone})

    }catch(error){
        res.status(500).json({ messages: "Server Error  updateAvailabilty", error: error.messages })
    }
}






export const getmet = async (req, res) => {
    const user = User.findById(req.user.id);
    if (!user) return res.status(404).json({ messages: "User Not Found 404" })
    res.json({ user: toUserResponse(user) });
};




