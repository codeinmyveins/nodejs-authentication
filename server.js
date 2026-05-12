const {app}  = require('./src/app.js')

const port = process.env.PORT || 8000

const start = () => {
    try {
        app.listen(port,()=>{
        console.log(`listening on http://localhost:${port}`)
        });
    } catch (error) {
        console.error(`Server failed to start: ${error.message}`)
        process.exit(1)
    }
}

start()
 
