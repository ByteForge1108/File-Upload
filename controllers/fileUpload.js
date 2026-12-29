const File = require("../models/File");
const cloudinary = require("cloudinary").v2;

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

function isSupported(type, supportedTypes){
    return supportedTypes.includes(type);
}

async function uploadFileToCloudinary(file, folder, quality) {
    const options = {folder};
    console.log("temp file path: ", file.tempFilePath);
    if(quality){
        options.quality = quality;
    }
    options.resource_type = "auto"
    return await cloudinary.uploader.upload(file.tempFilePath, options);
}

// imageUpload handler
exports.imageUpload = async (req, res) => {
    try{
        // data fetch
        const {name, tags, email} = req.body;
        console.log(name, tags, email);

        const file = req.files.imageFile;
        console.log(file);

        // validation
        const supportedFiles = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.')[1].toLowerCase();
        console.log("Filetype: ", fileType);

        if( !isSupported(fileType, supportedFiles)){
            return res.status(400).json({
                success: false,
                message: "Format not supported !!"
            });
        }

        // format supported
        const response = await uploadFileToCloudinary(file, "Codehelp");
        console.log(response);

        // db entry
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url
        })

        res.status(200).json({
            success: true,
            message: "Image successfully uploaded",
            imageUrl: response.secure_url 
        });
    }
    catch(err){
        console.error(err);
        res.status(400).json({
            success: false,
            message: "Something went wrong !!"
        })
    }
};

// video handler
exports.videoUpload = async (req, res) => {
    try{
        // data fetch
        const {name, tags, email} = req.body;
        console.log(name, tags, email);

        const file = req.files.videoFile;

        // validation
        const supportedFiles = ["mp4", "mov"];
        const fileType = file.name.split('.').pop().toLowerCase();
        console.log("Filetype: ", fileType);

        if( !isSupported(fileType, supportedFiles)){
            return res.status(400).json({
                success: false,
                message: "Format not supported !!"
            });
        }

        // format supported
        const response = await uploadFileToCloudinary(file, "Codehelp");
        console.log(response);

        // db entry
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url
        })

        res.status(200).json({
            success: true,
            message: "Video successfully uploaded",
            imageUrl: response.secure_url 
        });
    }
    catch(err){
        console.error(err);
        res.status(400).json({
            success: false,
            messsage: "Something went wrong !!"
        }) 
    }
};

// imageSizeReducer
exports.imageSizeReducer = async (req, res) => {
    try{
        // data fetch
        const {name, tags, email} = req.body;
        console.log(name, tags, email);

        const file = req.files.imageFile;
        console.log(file);

        // validation
        const supportedFiles = ["jpg", "jpeg", "png"];
        const fileType = file.name.split('.')[1].toLowerCase();
        console.log("Filetype: ", fileType);

        if( !isSupported(fileType, supportedFiles)){
            return res.status(400).json({
                success: false,
                message: "Format not supported !!"
            });
        }

        // format supported
        const response = await uploadFileToCloudinary(file, "Codehelp", 30);
        console.log(response);

        // db entry
        const fileData = await File.create({
            name,
            tags,
            email,
            imageUrl: response.secure_url
        })

        res.status(200).json({
            success: true,
            message: "Image successfully uploaded",
            imageUrl: response.secure_url 
        });
    }
    catch(err){
        console.error(err);
        res.status(400).json({
            success: false,
            message: "Something went wrong !!"
        })       
    }
}
