require('dotenv').config()
const express = require('express')
const cors = require('cors')
const route = require('./routes')
require('./databaseconnection')

const mindtoneserver = express()

mindtoneserver.use(cors())
mindtoneserver.use(express.json())
mindtoneserver.use(route)

PORT = 4000 || process.env.PORT
mindtoneserver.listen(PORT, () => {
    console.log(`Server running successfully at port number ${PORT}`);

})