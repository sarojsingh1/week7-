const allowedFields = ["title", "description", "isCompleted", "dueDate"];

function validateTaskBody({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body;

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({
        success: false,
        message: "Request body must be a JSON object."
      });
    }

    const unknownFields = Object.keys(body).filter((key) => !allowedFields.includes(key));
    if (unknownFields.length) {
      return res.status(400).json({
        success: false,
        message: `Unsupported field(s): ${unknownFields.join(", ")}`
      });
    }

    if (!partial && (typeof body.title !== "string" || !body.title.trim())) {
      return res.status(400).json({
        success: false,
        message: "Title is required and must be a non-empty string."
      });
    }

    if (partial && Object.keys(body).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Provide at least one field to update."
      });
    }

    if (body.title !== undefined &&
        (typeof body.title !== "string" || !body.title.trim() || body.title.trim().length > 100)) {
      return res.status(400).json({
        success: false,
        message: "Title must be a non-empty string of at most 100 characters."
      });
    }

    if (body.description !== undefined && typeof body.description !== "string") {
      return res.status(400).json({
        success: false,
        message: "Description must be a string."
      });
    }

    if (body.isCompleted !== undefined && typeof body.isCompleted !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "isCompleted must be true or false."
      });
    }

    if (body.dueDate !== undefined &&
        body.dueDate !== null &&
        (typeof body.dueDate !== "string" || Number.isNaN(Date.parse(body.dueDate)))) {
      return res.status(400).json({
        success: false,
        message: "dueDate must be a valid date string or null."
      });
    }

    next();
  };
}

module.exports = validateTaskBody;
