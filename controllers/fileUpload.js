const File = require("../models/File");

// localFileUpload --> handler function
exports.localFileUpload = async (req, res) => {
    try{
        // fetch file
        const file = req.files.file;
        console.log("This is your File: ", file);

       // create a path where file need to be stored in server
        let path = __dirname + "/files/" + Date.now() + `.${file.name.split('.')[1]}`;
        console.log("Path-->", path);

        // add path to the move function
        file.mv(path, (error) => {
            console.log(error);
        });

        // send a successful response
        res.json({
            success: true,
            message: "Local file uploaded successfully."
        })
    }
    catch(err){
        console.log("Not able to upload the file on the server !!")
        console.log(err);

        return res.status(500).json({
        success: false,
        message: "File upload failed."
        });
    }
}
