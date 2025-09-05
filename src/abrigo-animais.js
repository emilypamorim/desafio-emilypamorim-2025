class AbrigoAnimais {

  constructor() {
    this.animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
    
    this.brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'NOVELO', 'CAIXA', 'SKATE'];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    try {
      const brinquedos1 = brinquedosPessoa1.split(',').map(b => b.trim());
      const brinquedos2 = brinquedosPessoa2.split(',').map(b => b.trim());
      const ordem = ordemAnimais.split(',').map(a => a.trim());

      const nomesAnimais = Object.keys(this.animais);

      // Valida animais
      if (ordem.length !== new Set(ordem).size) {
        return { erro: 'Animal inválido' };
      }
      for (const animal of ordem) {
        if (!nomesAnimais.includes(animal)) {
          return { erro: 'Animal inválido' };
        }
      }

      // Valida brinquedos (duplicidade dentro de cada pessoa)
      if (brinquedos1.length !== new Set(brinquedos1).size || 
          brinquedos2.length !== new Set(brinquedos2).size) {
        return { erro: 'Brinquedo inválido' };
      }
      for (const brinquedo of [...brinquedos1, ...brinquedos2]) {
        if (!this.brinquedosValidos.includes(brinquedo)) {
          return { erro: 'Brinquedo inválido' };
        }
      }

      let adotadosPessoa1 = 0;
      let adotadosPessoa2 = 0;
      const resultado = [];
      const brinquedosGatoPessoa1 = new Set();
      const brinquedosGatoPessoa2 = new Set();
      const animaisAdotadosP1 = [];
      const animaisAdotadosP2 = [];

      for (const animalNome of ordem) {
        const animal = this.animais[animalNome];
        let podePessoa1 = false;
        let podePessoa2 = false;
        let usados1 = [];
        let usados2 = [];

        // Caso especial para Loco
        if (animalNome === 'Loco') {
          // Loco não precisa de ordem se tiver companhia
          podePessoa1 = (animaisAdotadosP1.length > 0) && (adotadosPessoa1 < 3);
          podePessoa2 = (animaisAdotadosP2.length > 0) && (adotadosPessoa2 < 3);
        } else {
          // Verifica para pessoa 1
          if (adotadosPessoa1 < 3) {
            usados1 = this.verificaOrdemBrinquedos(brinquedos1, animal.brinquedos, animal.tipo === 'gato' ? brinquedosGatoPessoa2 : null);
            podePessoa1 = usados1 !== false;
          }

          // Verifica para pessoa 2
          if (adotadosPessoa2 < 3) {
            usados2 = this.verificaOrdemBrinquedos(brinquedos2, animal.brinquedos, animal.tipo === 'gato' ? brinquedosGatoPessoa1 : null);
            podePessoa2 = usados2 !== false;
          }
        }

        let destino = 'abrigo';

        if (podePessoa1 && !podePessoa2) {
          destino = 'pessoa 1';
          adotadosPessoa1++;
          animaisAdotadosP1.push(animalNome);
          if (animal.tipo === 'gato' && usados1) {
            usados1.forEach(b => brinquedosGatoPessoa1.add(b));
          }
        } else if (!podePessoa1 && podePessoa2) {
          destino = 'pessoa 2';
          adotadosPessoa2++;
          animaisAdotadosP2.push(animalNome);
          if (animal.tipo === 'gato' && usados2) {
            usados2.forEach(b => brinquedosGatoPessoa2.add(b));
          }
        } else if (podePessoa1 && podePessoa2) {
          // Se ambas podem adotar, ninguém fica (especialmente para gatos)
          destino = 'abrigo';
        }

        resultado.push(`${animalNome} - ${destino}`);
      }

      // Ordena alfabeticamente
      resultado.sort((a, b) => a.split(' - ')[0].localeCompare(b.split(' - ')[0]));

      return { lista: resultado };

    } catch (error) {
      return { erro: 'Animal inválido' };
    }
  }

  verificaOrdemBrinquedos(brinquedosPessoa, brinquedosFavoritos, brinquedosGatoProibidos = null) {
    let idxFavorito = 0;
    const usados = [];

    for (const brinquedo of brinquedosPessoa) {
      if (idxFavorito < brinquedosFavoritos.length && brinquedo === brinquedosFavoritos[idxFavorito]) {
        // Para gatos, verifica se o brinquedo não está sendo usado pela outra pessoa
        if (brinquedosGatoProibidos && brinquedosGatoProibidos.has(brinquedo)) {
          return false;
        }
        usados.push(brinquedo);
        idxFavorito++;
      }
    }

    return idxFavorito === brinquedosFavoritos.length ? usados : false;
  }
}

export { AbrigoAnimais as AbrigoAnimais };