import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { criarApp } from '../helpers/criar-app';

const ana = { name: 'Ana', email: 'ana@pda.org', password: 'senha12345' };
const CAMPOS_PUBLICOS = ['createdAt', 'email', 'id', 'name'];
const campos = (corpo: unknown) => Object.keys(corpo as object).sort();

describe('Senha fora das respostas (BDD)', () => {
  let app: INestApplication<App>;
  let id: string;
  let cadastro: unknown;
  let auth: string;

  beforeEach(async () => {
    app = await criarApp();
    // Dado que Ana está cadastrada e autenticada
    const criada = await request(app.getHttpServer())
      .post('/auth/register')
      .send(ana);
    cadastro = criada.body;
    id = (criada.body as { id: string }).id;
    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: ana.email, password: ana.password });
    auth = `Bearer ${(login.body as { access_token: string }).access_token}`;
  });

  afterEach(async () => {
    await app.close();
  });

  it('a senha nunca aparece nas respostas da API', async () => {
    // Quando envio GET /users/{idAna} com o token da Ana
    const res = await request(app.getHttpServer())
      .get(`/users/${id}`)
      .set('Authorization', auth)
      // Então a resposta tem status 200
      .expect(200);

    // E o corpo não contém os campos "password" e "passwordHash"
    expect(res.body).not.toHaveProperty('password');
    expect(res.body).not.toHaveProperty('passwordHash');
  });

  it('o cadastro devolve só os campos públicos', () => {
    expect(campos(cadastro)).toEqual(CAMPOS_PUBLICOS);
  });

  it('a lista e o /users/me devolvem só os campos públicos', async () => {
    const lista = await request(app.getHttpServer())
      .get('/users')
      .set('Authorization', auth)
      .expect(200);
    const eu = await request(app.getHttpServer())
      .get('/users/me')
      .set('Authorization', auth)
      .expect(200);

    expect((lista.body as unknown[]).map(campos)).toEqual([CAMPOS_PUBLICOS]);
    expect(campos(eu.body)).toEqual(CAMPOS_PUBLICOS);
  });

  it('a atualização devolve só os campos públicos', async () => {
    const res = await request(app.getHttpServer())
      .patch(`/users/${id}`)
      .set('Authorization', auth)
      .send({ name: 'Ana Souza' })
      .expect(200);

    expect(campos(res.body)).toEqual(CAMPOS_PUBLICOS);
  });
});
