import express from "express";
const router = express.Router();
router.get("/users", (req, res) => res.send(201).json({
    name: "Aleks",
    age: 25
}));
export default router;
