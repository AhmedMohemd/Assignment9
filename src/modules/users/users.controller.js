import { Router } from "express";
import * as service from "./users.service.js";
import { auth } from "../../middlewares/auth.middleware.js";
const router = Router();
router.post("/signup", async (req, res, next) => {
  try {
    res.status(201).json(await service.signup(req.body));
  } catch (error) {
    next(error);
  }
});
router.post("/login", async (req, res, next) => {
  try {
    res.json(await service.login(req.body));
  } catch (error) {
    next(error);
  }
});
router.patch("/", auth, async (req, res, next) => {
  try {
    res.json(await service.updateUser(req.userId, req.body));
  } catch (error) {
    next(error);
  }
});
router.delete("/", auth, async (req, res, next) => {
  try {
    res.json(await service.deleteUser(req.userId));
  } catch (error) {
    next(error);
  }
});
router.get("/", auth, async (req, res, next) => {
  try {
    res.json(await service.getUser(req.userId));
  } catch (error) {
    next(error);
  }
});
export default router;
