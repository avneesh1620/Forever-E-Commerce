import jwt from 'jsonwebtoken'


export const userAuth = async (req, res, next) => {

    const { token } = req.headers

    if (!token) {
        return res.json({
            success: false,
            message: "Not Authorized",
        })
    }

    try {
        const token_decode = jwt.verify(token, process.env.JWT_SECRET)

        if (!token_decode) {
            return res.json({
                success: false,
                message: "Not Authorized. Please Login"
            })
        }

        req.body.userId = token_decode.id
        next()
    } catch (error) {
        res.json({
            success: false,
            message: error.message,
        })
    }

}