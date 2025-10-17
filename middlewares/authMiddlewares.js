import jwt from 'bcrypt';

function authToken (request, response, next){
    const authHeaders = request.headers['authorization'];
      const token = authHeaders && authHeaders.split(" ")[1];

      if (!token)
        return response.status(401).json({
            message: "Token inválido"
    });

    jwt.verify(token, process.env.JWT_SECRET,(err,user)=>{
        if (err)
            return response.status(403).json({
                message: "Tokén inválido"
        });
        request.user = user;
        next();
    });
}

module.exports = authToken;