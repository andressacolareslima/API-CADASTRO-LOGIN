const moongose = response ('mongoose');

async function ConnectionMongoDB (){
    try{
        await moongose.connection(process.env.MONGO_URI);
        console.log("Conection sucess")
} catch (err){
    console.log("Erro 500: Contate um administrador")
}
}

module.exports = ConnectionMongoDB;