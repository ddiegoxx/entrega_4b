import prismaClient from "../../prisma";

interface ReceiveRequest {
  description: string;
  value: number;
  type: string;
  date: string;
  user_id: string;
}

class CreateReceiveService{
  async execute({ description, type, value, date, user_id }: ReceiveRequest){
    console.log('📥 [CreateReceiveService] Iniciando criação de movimentação');
    console.log('👤 User ID:', user_id);
    console.log('📝 Descrição:', description);
    console.log('💰 Valor:', value);
    console.log('🏷️ Tipo:', type);
    console.log('📅 Data:', date);

    if (!user_id) {
      console.log('❌ Erro: User ID inválido');
      throw new Error("Invalid user");
    }

    const findUser = await prismaClient.user.findFirst({
      where:{
        id: user_id,
      }
    })

    console.log('👤 Usuário encontrado:', findUser?.name, 'Saldo atual:', findUser?.balance);

    if(type === "receita"){
      console.log('➕ Adicionando receita ao saldo');
      await prismaClient.user.update({
        where:{
          id: user_id,
        },
        data:{
          balance: findUser.balance + Number(value)
        }
      })


    }else{
      console.log('➖ Subtraindo despesa do saldo');
      await prismaClient.user.update({
        where:{
          id: user_id,
        },
        data:{
          balance: findUser.balance - Number(value)
        }
      })
    }


    const newReceive = await prismaClient.receive.create({
      data:{
        description,
        type,
        value,
        date,
        user_id,
      }
    })

    console.log('✅ Movimentação criada com sucesso!');
    console.log('ID:', newReceive.id);
    console.log('Dados:', newReceive);

    return newReceive;

   
  }
}

export { CreateReceiveService }