
const objectIdPattern = /^[0-9a-fA-F]{24}$/;

export function validateId(req, res, next) {
    if (!objectIdPattern.test(req.params.ticketId)) {
        const error = new Error('Invalid ticket ID');
        error.status = 400;
        return next(error);
    }

    next();
}
