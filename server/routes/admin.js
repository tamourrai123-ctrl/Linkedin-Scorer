import express from "express";

const router = express.Router();

export default function adminRoute(initialCount, getCount) {
  router.get("/visits", (req, res) => {
    const { password } = req.query;

    if (password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    res.json({ visits: getCount() });
  });

  return router;
}