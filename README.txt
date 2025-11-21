## Setup and Installations
----------------------------------------------------------------------------------------------

# Software Installations - 
1. Install MongoDB, Mongo Compass and Mongo DB Tools (containing mongodump, mongorestore, etc) in your local PC and setup the path in environment variable.
2. Install any prefer IDE for development (VS Code ,  Spring Tool Suite , etc).
3. Install JDK 17 and Node 18.18.0 and setup their paths in environment variable.

# Setup Project - 
1. Place the metals-and-minerals folder shared to you in your D drive -
D:\metals-and-minerals

2. Restore database using mongorestore command -
mongorestore --db ayurved_db_client "D:\metals-and-minerals\database\mongo_backup\ayurved_db_client"

3. Import the backend application using Spring Tool Suite or any prefer IDE (import using new maven project option) -
go to "D:\metals-and-minerals\backend" and choose "metals_and_minerals_backend" folder to import.
after import completed - if you are using spring tool suite then right click on the project and choose Run As -> Spring Boot App
then backend will run at port http://localhost:8081

4. Now oepn the "D:\metals-and-minerals\frontend" in VS Code or any prefer IDE -
open terminal and type - npm install --legacy-peer-deps
after completed type - npm start to start the frontend
check - http://localhost:3000

------------------------------------------------------------------------------------------------

# New UI design requirement -
D:\metals-and-minerals\new ui requirement