const mysql = require ('mysql2/promise');

async function main(money,sender,reciver){
    const connection=await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password:'root',
        database:'bank'
    });
    
    try{
        await connection.beginTransaction();
        await connection.execute(
            'UPDATE account SET balance = balance - ? WHERE id =?',
            [money,sender]
        )
    await connection.execute(
            'UPDATE account SET balance = balance + ? WHERE id =?',
            [money,reciver]
        )
    await connection.commit();
    console.log('Everything works fine :)')
    }

    catch(error){
        await connection.rollback();
        console.log("something went wrong :(",error.message)

    }
    finally{
        await connection.end();
    }

}

main(1000,1,2);