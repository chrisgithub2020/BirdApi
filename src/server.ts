import config from "./config"
import app from "./app"
import {connect} from "./models/bird"

const port = config.server.port()
const mongoDBURI = config.mongoDb.uri()

const server = {

    start: async () => {

        await connect() 
        app.listen(port, () => {
            console.log(`Server Running  on Port ${port}`)
        })
    }
}

export default server