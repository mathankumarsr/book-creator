import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    pageTitle: {
        type: String,
        required: true,
    },
    pages: [
        {
            id: {
                type: String,  
                required: true,
            },
            title: {
                type: String,
                required: true,
            },
            widgets: [
                {
                    id: {
                        type: String,
                        required: true,
                    },
                    type: {
                        type: String,
                        required: true,
                    },
                    x: Number,
                    y: Number,
                    width: Number,
                    height: Number,
                    props: {
                        type: Object,
                        required: true,
                    },
                },  
            ]
        },
    ],
});

const Book = mongoose.model("Book", bookSchema);

export default Book;