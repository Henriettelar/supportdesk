import Joi from 'joi';

const priorities = ['Høj', 'Middel', 'Lav'];

const ticketSchema = Joi.object({
    title: Joi.string().trim().min(1).required(),
    priority: Joi.string().trim().required().custom((value, helpers) => {
        const priority = priorities.find(
            (allowedPriority) => allowedPriority.toLowerCase() === value.toLowerCase()
        );

        if (!priority) {
            return helpers.error('any.only', { valids: priorities });
        }

        return priority;
    }),
    description: Joi.string().trim().min(1).required()
});

export function validateTicket(req, res, next) {
    const { error, value } = ticketSchema.validate(req.body, { abortEarly: false });

    if (error) {
        const validationError = new Error(
            error.details.map((detail) => detail.message).join('; ')
        );
        validationError.status = 400;
        return next(validationError);
    }

    req.body = value;
    next();
}
