# 02 · Fluxograma

```
                          ?page=N  (abre em qualquer tela)
                                  │
 ┌───────────────────────────────▼────────────────────────────────┐
 │ 1  CAPA  (doutora)  ── “trocando o Ozempic por essa mistura”   │
 └───────────────────────────────┬────────────────────────────────┘
                                 ▼
 2 Idade → 3 Corpo hoje → 4 Áreas do corpo (multi)
                    │
                    ▼
 5 Prova social  (91,3% · “na barriga e nas coxas”)  ← usa age + bodyAreas
                    │
 6 Matéria (“O efeito do Ozempic por R$ 5”) → 7 NOME
                    │
 8 Peso hoje (weightImpact) → 9 Tentativas → 10 Virada
                    │
 11 Barreiras (multi) → 12 Ozempic R$1.000 → 13 Objetivos (multi)
                    │
 14 Inchaço → 15 Como age → 16 Peso → 17 Altura → 18 Peso desejado
                    │
                    ▼
 19 Previsão  (curva + meta; perda = (peso−meta)×1,2)  ← usa weight, desiredWeight
                    │
 20 Rotina → 21 Sono → 22 Compromisso → 23 Primeiro resultado
                    │
                    ▼
 24 ANÁLISE (loading ~6,3 s)
                    │
                    ▼
 25 DIAGNÓSTICO  (IMC real, 4 alertas, insight, 6 benefícios, Rose)
                    │   ← usa height, weight, firstResult, barriers, appearance,
                    │     bloating, bodyAreas, weightImpact, sleep
                    ▼
 26 Depoimentos (4 antes/depois) → 27 ROTINA PRONTA (loading ~8,5 s)
                    │
                    ▼
 28 OFERTA  (plano 21 dias + 3 bônus + stack R$293,80 → R$27,90 + garantia + FAQ)
                    │
                    ▼
          CHECKOUT  PayT  ◄── A/B 50/50 ──►  LastLink   (+ UTMs + sid)
```

## Dependências de personalização

| Onde | Usa |
|---|---|
| Tela 5 | `age`, `bodyAreas` |
| Telas 8, 10, 15, 19, 25, 28 | `name` |
| Tela 18 | `weight` (limite superior) |
| Tela 19, 25, 28 | `weight`, `desiredWeight` |
| Tela 25 (alertas) | `firstResult` + respostas fixas |
| Tela 25 (insight) | `barriers`, `appearance`, `bloating`, `bodyAreas`, `weightImpact`, `sleep` — por prioridade |
| Tela 28 (plano) | `weight − desiredWeight` (marcos 14 e 21 dias) |
| Tela 28 (vagas) | hora do relógio |
| Tela 28 (data) | data de hoje por extenso (pt-BR) |
