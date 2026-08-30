const Note = require("../models/notesSchema");

const notesController = {

      listNotes: async (req, res) => {
        try {
          const search = req.query.search;

           let data;

           if(search){

           data = await Note.find({
             title:{
               $regex: search,
               $options:"i"
              } 
           });

            }
             else{

              data = await Note.find();

             }

      res.render("view.ejs",{data});
            } catch (err) {
              res.json({
                message: "Something went wrong."
              });
            }
          },

      




      showNote: async (req, res) => {
        try {
          const data = await Note.findById(req.params.id);

          if (!data) {
            return res.render("view", { data: [] });
          }

          res.render("view", { data: [data] });
        } catch (err) {
          res.json({
            message: "Something went wrong."
          });
        }
      },

      

      createNote: async (req, res) => {
         res.render("form");
      },
      
      
      saveNote : async (req, res) => {
  
          const title = req.body.title;
          const body = req.body.body;
  
          if (!title || !body) {
  
              return res.json({
              message: "Title and Body are required."
             });
  
          }
  
          await Note.create({ title: title, body: body });
             
          res.redirect("/notes");
  
      },



      editNote: async (req, res) => {
        try {
          const data = await Note.findById(req.params.id);

          if (!data) {
            return res.json({
              message: "Note not found."
            });
          }

          res.render("edit", { data });

        } catch (err) {
          res.json({
            message: "Something went wrong."
          });
        }
      },


    updateNote : async (req, res) => {

        const id = req.params.id;

        const title = req.body.title;
        const body = req.body.body;

        const data = await Note.findByIdAndUpdate(
            id,
            {
                title: title,
                body: body
            },
            {
                new: true
            }
        );


        if (!data) {
          return res.json({
            message: "Note not found."
          });
        }

        res.redirect(`/notes/${id}`);

    },



       deleteNote : async (req, res) => {

         await Note.findByIdAndDelete(req.params.id);
        res.redirect("/notes");



      }

      
}
  

module.exports = notesController;




