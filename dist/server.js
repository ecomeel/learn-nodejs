import app from './app';
const PORT = process.env.PORT || 3000;
// await connectDB()
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
