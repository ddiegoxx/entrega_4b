import prismaClient from "../../prisma";

interface ReceiveRequest {
  id: string;
  description: string;
  value: number;
  type: string;
  date: string;
  user_id: string;
}

class UpdateReceiveService {
  async execute({ id, description, value, type, date, user_id }: ReceiveRequest) {
    if (!user_id) {
      throw new Error("Invalid user");
    }

    // Buscar movimentação atual
    const receive = await prismaClient.receive.findFirst({
      where: {
        id: id,
        user_id: user_id, // Garante que o usuário é o dono
      },
    });

    if (!receive) {
      throw new Error("Receive not found");
    }

    // Buscar usuário
    const findUser = await prismaClient.user.findFirst({
      where: {
        id: user_id,
      },
    });

    // Calcular diferença de valor
    let balanceDifference = 0;

    // Se mudou o tipo ou o valor, precisa recalcular
    if (receive.type === "receita" && type === "receita") {
      // Receita para receita: adiciona diferença
      balanceDifference = value - receive.value;
    } else if (receive.type === "despesa" && type === "despesa") {
      // Despesa para despesa: subtrai diferença
      balanceDifference = -(value - receive.value);
    } else if (receive.type === "receita" && type === "despesa") {
      // Receita para despesa: remove receita + adiciona despesa
      balanceDifference = -(receive.value + value);
    } else if (receive.type === "despesa" && type === "receita") {
      // Despesa para receita: remove despesa + adiciona receita
      balanceDifference = receive.value + value;
    }

    const newBalance = findUser.balance + balanceDifference;

    // Atualizar balance do usuário
    await prismaClient.user.update({
      where: {
        id: user_id,
      },
      data: {
        balance: newBalance,
      },
    });

    // Atualizar movimentação
    const updatedReceive = await prismaClient.receive.update({
      where: {
        id: id,
      },
      data: {
        description,
        type,
        value,
        date,
      },
    });

    return updatedReceive;
  }
}

export { UpdateReceiveService };
