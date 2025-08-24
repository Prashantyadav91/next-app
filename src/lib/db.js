
const {username, password} = process.env;
export const connectionString = "mongodb+srv://"+username+":"+password+"@cluster0.ef1jerc.mongodb.net/productDB?retryWrites=true&w=majority&appName=Cluster0"