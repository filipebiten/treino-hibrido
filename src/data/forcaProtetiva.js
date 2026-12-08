// ══════════════════════ BLOCO 5.1 — FORÇA PROTETIVA ══════════════════════
// Aditivo, não mexe no ABC existente (musculacao.js). Oferecido como bloco opcional
// extra pra quem quer reforçar prevenção de lesão de corrida, não substitui o ABC.
export const FORCA_PROTETIVA = {
  id: "forca-protetiva", title: "Força protetiva", subtitle: "2-3x/semana, fora do dia de leg day", time: "~15 min",
  exercises: [
    { name: "Heel raise joelho reto (panturrilha)", sets: 3, reps: 15, type: "exercise", rest: 45,
      how: "Posição: Em pé, de frente para a parede, pontas dos dedos da mão na parede só para equilíbrio. Pés na largura do quadril, joelhos esticados. Com degrau, ponta do pé na borda; sem degrau, no chão mesmo.\nMovimento: Suba na ponta dos pés em 1 segundo. Segure 1 segundo lá em cima. Desça contando até 3, até o calcanhar encostar.\nErro comum: Dobrar o joelho na subida ou jogar o peso para o dedinho. Joelho reto o tempo todo, peso passando pela base do dedão.\nDeve sentir: Na parte grossa da panturrilha, logo abaixo do joelho. Não é para doer na sola do pé." },
    { name: "Heel raise joelho dobrado (panturrilha)", sets: 3, reps: 15, type: "exercise", rest: 45,
      how: "Posição: Igual ao anterior, mas com os joelhos um pouco dobrados, como quem vai sentar num banco alto. Essa dobra fica a série inteira.\nMovimento: Suba na ponta dos pés, segure 1 segundo, desça contando até 3. O joelho não estica nem dobra mais.\nErro comum: Esticar o joelho na subida, aí vira o exercício anterior. São dois exercícios, não repetição: joelho reto trabalha a parte alta da panturrilha; joelho dobrado tira ela de cena e trabalha a parte de baixo, perto do calcanhar.\nDeve sentir: Mais embaixo na panturrilha, perto do calcanhar. Se sentir só lá em cima, o joelho está esticando." },
    { name: "Glúteo médio — step-down lateral", sets: 3, reps: 10, type: "exercise", rest: 45,
      how: "Posição: De lado na borda de um degrau (escada ou caixa firme, 15 a 20 cm), apoiado numa perna só. A outra perna fica solta para fora do degrau. Mão na parede ou corrimão se precisar.\nMovimento: Dobre o joelho da perna de apoio e desça o pé solto contando até 3, até o calcanhar quase tocar o chão. Não apoie. Suba de volta. 10 de um lado, depois troque.\nErro comum: O quadril do lado da perna solta cair, ficando mais baixo que o outro. Esse é o ponto do exercício: os dois lados do quadril ficam retos, como um nível de pedreiro. O joelho de apoio fica alinhado com o segundo dedo do pé, sem entrar para dentro. Se não conseguir segurar, use um degrau mais baixo.\nDeve sentir: Na lateral do quadril da perna de apoio, em cima e do lado de fora do bumbum. Também na coxa da frente. Não deve doer o joelho." },
    { name: "Rotação externa de quadril com elástico", detail: "Cada lado", sets: 3, reps: 12, type: "exercise", rest: 30,
      how: "Posição: Sentado na ponta de uma cadeira, coluna reta, joelhos dobrados em ângulo reto, coxas paradas no assento. Elástico amarrado num pé de mesa do lado de FORA da perna que vai trabalhar, a outra ponta em volta do tornozelo. Sem elástico: faça sem peso e segure 3 segundos no fim.\nMovimento: Sem tirar a coxa do lugar, leve o pé para dentro, cruzando na frente da outra canela. O joelho é a dobradiça. Volte contando até 3. 12 de um lado, depois troque.\nErro comum: Inclinar o tronco ou tirar o bumbum da cadeira para ajudar. A coxa não sai do lugar; só a canela se move.\nDeve sentir: No fundo do quadril, atrás e do lado de fora, na região do bumbum. Não deve sentir no joelho; se sentir, use menos elástico ou faça sem." },
    { name: "Nórdico (isquiotibiais)", sets: 3, reps: 6, type: "exercise", rest: 60,
      how: "Posição: Ajoelhado num tapete ou almofada, tronco reto, coxas em pé. Alguém segura seus tornozelos firme no chão. Sem parceiro: prenda os calcanhares embaixo de um móvel pesado e firme (sofá, cama), com uma toalha por cima. Mãos na frente do peito, prontas para apoiar.\nMovimento: Incline o corpo inteiro para frente, reto como uma tábua, o mais devagar que conseguir, freando com a parte de trás da coxa. Quando não der mais para frear, apoie as mãos no chão. Isso é esperado, não é falha. Empurre o chão com as mãos para voltar.\nErro comum: Dobrar no quadril, empinando o bumbum para trás. Aí a coxa para de trabalhar. Joelho, quadril, tronco e cabeça em linha reta. Outro erro: despencar no final. Se ainda não dá para frear nada, desça só um pedaço (20 a 30 cm) e volte.\nDeve sentir: Esforço forte atrás da coxa. Pontada ou cãibra atrás da coxa: pare a série. Não deve sentir na lombar." },
    { name: "Core antirrotação (Pallof press)", sets: 3, reps: 12, type: "exercise", rest: 45,
      how: "Posição: Elástico amarrado na altura do peito num ponto firme (maçaneta de porta fechada, pilar). Fique de lado para esse ponto, a um passo de distância, pés na largura dos ombros, joelhos um pouco dobrados. Segure a ponta do elástico com as duas mãos, colada no meio do peito.\nMovimento: Empurre as mãos para frente até esticar os braços. Segure 2 segundos. Volte ao peito. 12 vezes, depois vire para o outro lado.\nErro comum: O tronco girar na direção do elástico. O exercício é não deixar girar: peito e umbigo olham para frente o tempo todo. Se girar, o elástico está pesado: chegue um passo mais perto do ponto ou use um elástico mais fraco.\nDeve sentir: Na barriga, principalmente na cintura, dos lados. Não deve sentir no ombro nem na lombar." },
  ],
};

// Pliometria — maior impacto articular, por isso tem gate: só libera depois de 4
// semanas (28 dias) com dor estável e baixa. Sem isso, pliometria em fascite ativa
// pode piorar o quadro.
export const PLIOMETRIA = {
  id: "pliometria", title: "Pliometria leve", subtitle: "1x/semana — só após gate liberado", time: "~8 min",
  exercises: [
    { name: "Skip baixo", sets: 3, duration: 20, type: "timer", how: "Posição: Em pé, de tênis, em piso firme. Braços soltos, como na corrida.\nMovimento: Corra no lugar com os joelhos baixos (sobem só um palmo), passos curtos e rápidos, durante o cronômetro.\nErro comum: Bater o pé no chão. Aterrissagem leve, na ponta do pé, joelho mole. Som alto quando o pé toca o chão é sinal de erro: deixe o passo mais leve e mais curto.\nDeve sentir: Panturrilha trabalhando, leve. Não deve sentir na sola do pé nem no calcanhar; se sentir, pare." },
    { name: "Pular corda (ou simulado)", sets: 3, duration: 30, type: "timer", how: "Posição: Em pé, pés juntos, de tênis, em piso firme. Sem corda: gire os punhos como se tivesse a corda.\nMovimento: Saltos pequenos, só o bastante para a corda passar (dois ou três dedos acima do chão), ritmo constante durante o cronômetro.\nErro comum: Pular alto e cair com o calcanhar ou com o joelho travado. Aterrissagem leve, na ponta do pé, joelho mole. Som alto na aterrissagem é sinal de erro.\nDeve sentir: Panturrilha trabalhando, leve. Não deve sentir na sola do pé nem no calcanhar; se sentir, pare." },
  ],
};

const GATE_DIAS = 28;
const GATE_DOR_MAX_MEDIA = 2;
const GATE_DOR_MAX_PICO = 4;

// Bloco 5.1 — gate de pliometria: dor baixa e estável nas últimas 4 semanas.
export function gatePliometria(dorLog, hojeISO) {
  const dias = [];
  for (let i = 0; i < GATE_DIAS; i++) {
    const d = new Date(hojeISO + "T00:00:00"); d.setDate(d.getDate() - i);
    const iso = d.toISOString().slice(0, 10);
    if (dorLog[iso] != null) dias.push(dorLog[iso]);
  }
  if (dias.length < GATE_DIAS * 0.7) return { liberado: false, motivo: `Faltam registros de dor — precisa de ~${GATE_DIAS} dias de histórico pra avaliar estabilidade.` };
  const media = dias.reduce((s, d) => s + d, 0) / dias.length;
  const pico = Math.max(...dias);
  if (media > GATE_DOR_MAX_MEDIA || pico > GATE_DOR_MAX_PICO) {
    return { liberado: false, motivo: `Dor ainda não está baixa e estável o suficiente (média ${media.toFixed(1)}, pico ${pico}) — pliometria fica pra depois.` };
  }
  return { liberado: true };
}

// Bloco 5.2 — teste funcional mensal: heel raise unilateral até falha, cada perna.
// Assimetria >10% entre as pernas é sinal de alerta (não crítico, só pra acompanhar).
const LIMIAR_ASSIMETRIA_PCT = 10;
export function calcularAssimetria(repsEsquerda, repsDireita) {
  if (!repsEsquerda || !repsDireita) return null;
  const maior = Math.max(repsEsquerda, repsDireita), menor = Math.min(repsEsquerda, repsDireita);
  const pct = Math.round(((maior - menor) / maior) * 100);
  return { pct, acimaDoLimiar: pct > LIMIAR_ASSIMETRIA_PCT };
}
