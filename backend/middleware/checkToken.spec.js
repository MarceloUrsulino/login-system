
const middleware = require('./checkToken')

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

    test('deve retornar 401 quando não houver header de autorização', async () => {
        middleware(req,res,next)
        
        expect(res.status).toHaveBeenCalledWith(401)
        expect(res.json).toHaveBeenCalledWith({message:'Acesso negado.'})
        expect(next).not.toHaveBeenCalled()
    })

})