import { Router } from "express";
import * as service from "./notes.service.js";
import { auth } from "../../middlewares/auth.middleware.js";
const router = Router();
router.post("/", auth, async (req, res, next) => {
  try {
    res.status(201).json(await service.createNote(req.userId, req.body));
  } catch (error) {
    next(error);
  }
});
router.patch("/all", auth, async (req, res, next) => {
  try {
    res.json(await service.updateAllTitles(req.userId, req.body.title));
  } catch (error) {
    next(error);
  }
});
router.get("/paginate-sort", auth, async (req, res, next) => {
  try {
    res.json(await service.paginateAndSortNotes(req.userId, req.query));
  } catch (error) {
    next(error);
  }
});
router.get("/note-by-content", auth, async (req, res, next) => {
  try {
    res.json(await service.getNoteByContent(req.userId, req.query.content));
  } catch (error) {
    next(error);
  }
});
router.get("/note-with-user", auth, async (req, res, next) => {
  try {
    res.json(await service.notesWithUser(req.userId));
  } catch (error) {
    next(error);
  }
});
router.get("/aggregate", auth, async (req, res, next) => {
  try {
    res.json(await service.aggregateNotes(req.userId, req.query.title));
  } catch (error) {
    next(error);
  }
});
router.get("/:id", auth, async (req, res, next) => {
  try {
    res.json(await service.getNoteById(req.params.id, req.userId));
  } catch (error) {
    next(error);
  }
});
router.put("/replace/:noteId", auth, async (req, res, next) => {
  try {
    res.json(
      await service.replaceNote(req.params.noteId, req.userId, req.body),
    );
  } catch (error) {
    next(error);
  }
});
router.patch("/:noteId", auth, async (req, res, next) => {
  try {
    res.json(await service.updateNote(req.params.noteId, req.userId, req.body));
  } catch (error) {
    next(error);
  }
});
router.delete("/:noteId", auth, async (req, res, next) => {
  try {
    res.json(await service.deleteNote(req.params.noteId, req.userId));
  } catch (error) {
    next(error);
  }
});
router.delete("/", auth, async (req, res, next) => {
  try {
    res.json(await service.deleteAllNotes(req.userId));
  } catch (error) {
    next(error);
  }
});
export default router;
