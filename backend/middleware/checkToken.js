const jwt = require('jsonwebtoken')

    const checkToken = (req, res, next) =>{
        if(!req.headers.authorization){ // se a requisição veio sem o header Authorization, nega o acesso
            res.status(401).json({message: 'Acesso negado.'}) 
            return
        }
        const authHeader = req.headers.authorization //pega o texto do header   
        const token = authHeader.split(" ")[1] //separa e pega o segundo segundo pedaço do header
         

        try {
        
        const verified = jwt.verify(token, process.env.JWT_SECRET, {algorithms: ['HS256']})//confere assinatura (HS256) e validade do token
        req.user = verified// guarda os dados do token (o id) no req
        next()

        } catch (err) {

            if(err.name === 'TokenExpiredError'){ //checa se o token venceu
                return res.status(401).json({ message: 'token expirado.'}) 
            }else{
                return res.status(401).json({ message: 'Token inválido.'})
            }
            
        }
        
    }

    module.exports = checkToken