import mongoose from 'mongoose';

export const dbConnection = async () => {
  try {
    // Tu cadena de conexión real extraída de tu .env original
    const dbUrl = "mongodb://admin:Bianca200527@ac-ueg3wu9-shard-00-00.pzupmq8.mongodb.net:27017,ac-ueg3wu9-shard-00-01.pzupmq8.mongodb.net:27017,ac-ueg3wu9-shard-00-02.pzupmq8.mongodb.net:27017/mcdonalds?ssl=true&replicaSet=atlas-xcabhx-shard-0&authSource=admin&appName=Cluster0";
    
    await mongoose.connect(dbUrl);
    console.log('🟢 Base de datos de McDonald\'s conectada exitosamente a MongoDB Atlas');
  } catch (error) {
    console.error('🔴 Error al conectar la base de datos:', error.message);
    throw new Error('Error al iniciar la base de datos');
  }
};