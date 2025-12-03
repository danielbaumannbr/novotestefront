import { expect } from 'chai';
import maiorDeIdade from '../idade.js';

describe('Função maiorDeIdade', () => {
  it('deve retornar true para idade >= 18', () => {
    expect(maiorDeIdade(18)).to.be.true;
    expect(maiorDeIdade(25)).to.be.true;
  });

  it('deve retornar false para idade < 18', () => {
    expect(maiorDeIdade(17)).to.be.false;
  });
});
