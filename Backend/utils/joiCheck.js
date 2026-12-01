const Joi = require("joi")

const registerSchema = Joi.object({
    name: Joi.string()
        .min(3)
        .required(),

    email: Joi.string()
        .email()
        .required(),

    password: Joi.string()
        .min(6)
        .required()
});

const loginSchema = Joi.object({
    name: Joi.string()
        .min(3)
        .required(),

    password: Joi.string()
        .min(6)
        .required()
});

const requestSchema = Joi.object({
    type: Joi.string()
        .required(),

    from: Joi.string()
        .required(),

    to: Joi.string()
        .required(),

    status: Joi.string()
        .required(),
    name: Joi.string()
        .required()
})

const taskSchema = Joi.object({
    type: Joi.string()
        .required(),

    target: Joi.string()
        .required(),

    title: Joi.string()
        .required()
})

module.exports = { loginSchema, registerSchema, requestSchema, taskSchema }