import jwt from 'jsonwebtoken'
import User from '../models/User.js'




//The Below is the Main Auth MiddleWare 
//MODULE 1

export const auth = async (req, res, next) => {
    try {
        const header = req.headers.authorization || '';
        if (!header.startsWith('Bearer ')) {
            return res.status(401).json({ message: "Authorization Token Missing" });
        }


        const token = header.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password')

        if (!user) return res.status(401).json({ message: "User Not Found" });

        req.user = { id: user._id.toString(), email: user.email, role: user.role };
        next();

    } catch {
        return res.status(401).json({ message: "invalid or expired token" })
    }
}

//MiddleWare For the requireAdmin

export const requireAdmin = (req, res, next) => {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({ message: "Admin access required" });  
    }
    next();

};

