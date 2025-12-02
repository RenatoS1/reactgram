const mongoose = require("mongoose");

const dbUser = process.env.DB_USER;
const dbPassword = process.env.DB_PASS;

const conn = async () => {
  try {
    const dbConn = await mongoose.connect(
      `mongodb+srv://${dbUser}:${dbPassword}@cluster0.vgp76yy.mongodb.net/reactgram?retryWrites=true&w=majority&appName=Cluster0`
    );

    console.log("✅ MongoDB connected");
    return dbConn;
  } catch (error) {
    console.error("❌ Erro ao conectar ao MongoDB:", error);
    throw error;
  }
};

module.exports = conn;
