import Joi from "joi";

const loginUserValidation = (reqBody) => {
    const loginSchema = Joi.object({
    username: Joi.string().required().min(5).max(255),
    password: Joi.string().required().min(6).max(104)
})
return loginSchema.validate(reqBody)

}

export {loginUserValidation}