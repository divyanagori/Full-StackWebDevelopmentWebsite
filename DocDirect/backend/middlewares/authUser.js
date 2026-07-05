import jwt from 'jsonwebtoken'

// user authentication middleware

const authUser = async (req, res, next) => {
    try {
      const { token } = req.headers;
      if (!token) {
        return res.json({ success: false, message: 'Not Authorized Login Again' });
      }
  
      const token_decode = jwt.verify(token, process.env.JWT_SECRET);
      req.userId = token_decode.id;  // ✅ use req.userId instead of req.body.userId
      next();
    } catch (error) {
      console.log(error);
      res.json({ success: false, message: error.message });
    }
  };
  
    
export default authUser