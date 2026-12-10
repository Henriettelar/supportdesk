const objectIdPattern = /^[0-9a-fA-F]{24}$/;

export function requireEmployee(req, res, next) {
    const { employeeId } = req.body ?? {};

    if (typeof employeeId !== 'string' || !objectIdPattern.test(employeeId)) {
        const error = new Error('A valid employeeId is required');
        error.status = 400;
        return next(error);
    }

    next();
}
