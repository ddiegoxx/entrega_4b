import {Request, Response, NextFunction } from 'express'
import { verify } from 'jsonwebtoken'

interface Payload{
  sub: string;
}

export function isAuthenticated(
  request: Request,
  response: Response,
  next: NextFunction,
){
  console.log('🔐 [isAuthenticated] Verificando autenticação');
  console.log('📋 Headers:', request.headers.authorization ? '✅ Tem Authorization' : '❌ Sem Authorization');
  
  const authToken = request.headers.authorization;

  if(!authToken){
    console.log('❌ Sem token, retornando 401');
    return response.status(401).end();
  }

  const [, token] = authToken.split(" ");
  console.log('🔑 Token:', token.substring(0, 20) + '...');

  try{
    const { sub } = verify(
      token,
      "4f93ac9d10cb751b8c9c646bc9dbccb9",
    ) as Payload;

    console.log('✅ Token válido, user_id:', sub);
    request.user_id = sub;

    return next();

  }catch(err){
    console.log('❌ Token inválido:', err);
    return response.status(401).end();
  }

}
