
//limite de tentaiva de login 
const rateLimiter = require('express-rate-limit')

const limiter = rateLimiter({
    windowMs:15 * 60 * 1000, // dentro de 15 minutos
    limit: 5, // mesmo IP 5 tentativas
    message: {error: 'Muitas tentativas, tente novamente mais tarde.'}, 
    standardHeaders: 'draft-8',
    legacyHeaders: false    
})

module.exports = limiter