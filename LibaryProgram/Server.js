
express = require("express")
app = express()
var bodyparser= require("body-parser")
app.use(bodyparser.json())
app.use(bodyparser.urlencoded({extended:false}))

app.get('./allbooks', async(req,res)=> {
    const d = await Books.find();
    return res.json(d)
})

pp.get('/getbook/:id',function(req, res) {
 let id = req.params.id;
 Books.findById(id, function(err, book) {
 res.json(book);
 });
 });
 let newbook = new Books(req.body);
app.post('/updatebook/:id', async (req, res) => { try {
 const id = req.params.id;
 // Optional: whitelist fields to prevent unintended updates
 const update = {
 booktitle: req.body.booktitle,
 PubYear: req.body.PubYear,
 author: req.body.author,
 Topic: req.body.Topic,
 formate: req.body.formate
 };
 console.log("Update request:", { id, update });
 // Perform the update
 const updatedBook = await Books.findByIdAndUpdate(
 id,
 { $set: update }, // use $set to avoid replacing the whole document
 {
 new: true, // return the updated doc
 runValidators: true, // enforce schema validation on updates
 // omitUndefined: true // optional: ignore fields that are undefined
 }
 );
 if (!updatedBook) {
 return res.status(404).json({ error: 'Book not found' });
 }
 // You can return the updated document or just a message
 return res.status(200).json({
 message: 'Book updated successfully',
 book: updatedBook
 });
 } catch (err) {
 console.error('Update error:', err);return res.status(500).json({
 error: 'Failed to update book',
 details: err.message
 });
 }
}
)
app.post('/deleteBook/:id', async (req, res) => {
 try {
 const id = req.params.id;
 console.log("Deleting book:", id);
 const deletedBook = await Books.findByIdAndDelete(id);
 if (!deletedBook) {
 return res.status(404).json({ error: 'Book not found' });
 }
 res.status(200).send('Book Deleted');
 } catch (err) {
 console.error('Delete error:', err);
 res.status(500).json({ error: 'Failed to delete book', details: err.message });
 }
});

(async () => {
 await connectDB(); // Promise-based connection
 app.listen(5000, () => console.log('✅ Server running on port 5000'));
})();
