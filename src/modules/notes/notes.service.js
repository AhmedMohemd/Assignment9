import { Note } from "../../DB/models/note.model.js";
import mongoose from "mongoose";
export const createNote = async (userId, data) => {
  const { title, content } = data;
  const note = await Note.create({
    title,
    content,
    userId,
  });
  return { message: "Note created", note };
};
export const updateNote = async (noteId, userId, data) => {
  const note = await Note.findById(noteId);
  if (!note) {
    throw { cause: { status: 404 }, message: "Note not found" };
  }
  if (note.userId.toString() !== userId.toString()) {
    throw { cause: { status: 403 }, message: "You are not the owner" };
  }
  note.title = data.title ?? note.title;
  note.content = data.content ?? note.content;
  await note.save();
  return { message: "updated", note };
};
export const replaceNote = async (noteId, userId, data) => {
  const note = await Note.findById(noteId);
  if (!note) {
    throw { cause: { status: 404 }, message: "Note not found" };
  }
  if (note.userId.toString() !== userId.toString()) {
    throw { cause: { status: 403 }, message: "You are not the owner" };
  }
  note.title = data.title;
  note.content = data.content;
  await note.save();
  return note;
};
export const updateAllTitles = async (userId, title) => {
  const result = await Note.updateMany({ userId }, { $set: { title } });
  if (result.modifiedCount === 0) {
    throw { cause: { status: 404 }, message: "No note found" };
  }
  return { message: "All notes updated" };
};
export const deleteNote = async (noteId, userId) => {
  const note = await Note.findById(noteId);
  if (!note) throw { cause: { status: 404 }, message: "Note not found" };
  if (note.userId.toString() !== userId.toString()) {
    throw { cause: { status: 403 }, message: "You are not the owner" };
  }
  await note.deleteOne();
  return { message: "deleted", note };
};
export const paginateAndSortNotes = async (userId, query) => {
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 5;
  const skip = (page - 1) * limit;
  return await Note.find({ userId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);
};
export const getNoteById = async (noteId, userId) => {
  const note = await Note.findById(noteId);
  if (!note) throw { cause: { status: 404 }, message: "Note not found" };
  if (note.userId.toString() !== userId.toString()) {
    throw { cause: { status: 403 }, message: "You are not the owner" };
  }
  return note;
};
export const getNoteByContent = async (userId, content) => {
  const note = await Note.findOne({ userId, content });
  if (!note) throw { cause: { status: 404 }, message: "No note found" };
  return note;
};
export const notesWithUser = async (userId) => {
  return await Note.aggregate([
    { $match: { userId: new mongoose.Types.ObjectId(userId) } },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    {
      $project: {
        title: 1,
        createdAt: 1,
        user: { email: "$user.email" },
      },
    },
  ]);
};
export const aggregateNotes = async (userId, title) => {
  const matchStage = { userId: new mongoose.Types.ObjectId(userId) };
  if (title) matchStage.title = title;
  return await Note.aggregate([
    { $match: matchStage },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    { $unwind: "$user" },
    {
      $project: {
        title: 1,
        createdAt: 1,
        user: {
          name: "$user.name",
          email: "$user.email",
        },
      },
    },
  ]);
};
export const deleteAllNotes = async (userId) => {
  await Note.deleteMany({ userId });
  return { message: "All notes deleted successfully" };
};
