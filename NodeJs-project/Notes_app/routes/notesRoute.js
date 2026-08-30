const express = require("express");
const router = express.Router();
const notesController = require("../controllers/notesController");


router.get("/", (req, res) => {
    res.render("home");
});

router.get("/notes", notesController.listNotes);

router.get("/notes/new", notesController.createNote);
router.post("/notes/new", notesController.saveNote);

router.get("/notes/:id", notesController.showNote);

router.get("/notes/:id/edit", notesController.editNote);
router.post("/notes/:id/edit", notesController.updateNote);



router.post("/notes/:id/delete", notesController.deleteNote);

module.exports = router;
