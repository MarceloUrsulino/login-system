
const checkToken = require('./checkToken')
const middleware = require('./checkToken')
const jwt = require('jsonwebtoken')

jest.mock('jsonwebtoken', () => {
    return {
        verify: jest.fn()
    }
})

describe('checkToken',  () => {

    let req, res, next

    beforeEach(() => {

        jest.resetAllMocks()
        req = { headers: {} }
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        }
        next = jest.fn()
    })

    test('Retorna 401 quando não houver header de autorização', () => {
        middleware(req,res,next)

        expect(res.status).toHaveBeenCalledWith(401)
        expect(res.json).toHaveBeenCalledWith({message:'Acesso negado.'})
        expect(next).not.toHaveBeenCalled()
    })

    test('Retorna 401 quando o token estiver expirado', () => {

        req.headers.authorization = 'Bearer token-falso'
        const err = new Error('jwt expired')
        err.name = 'TokenExpiredError'
        jwt.verify.mockImplementation(() => { throw err })
        checkToken(req,res,next)
        expect(res.status).toHaveBeenCalledWith(401)
        expect(res.json).toHaveBeenCalledWith({message: 'token expirado.'})
        expect(next).not.toHaveBeenCalled()
        expect(jwt.verify).toHaveBeenCalledWith('token-falso', process.env.JWT_SECRET, {algorithms: ['HS256']})
    })

})