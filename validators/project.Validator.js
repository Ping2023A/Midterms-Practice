export const validateProject = (req, res, next) => {
    const { name, description, createdBy } = req.body;

    if (!name) {
        return res.status(400).json({ error: "Name is required" });
    }

    next();
};
