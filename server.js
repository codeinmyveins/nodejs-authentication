const {app}  = require('./src/app.js');
const { connectDB } = require('./src/config/db.js');

const port = process.env.PORT || 8000

const start = async () => {
    try {
        await connectDB(process.env.MONGO_URI)
        await app.listen(port, ()=>{
            console.log(`listening on http://localhost:${port}`)
        });
    } catch (error) {
        console.error(`Server failed to start: ${error.message}`)
        process.exit(1)
    }
}

start();
 
