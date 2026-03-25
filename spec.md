# SCROG Master Plants

## Current State
App com guia de cultivo cannabis, busca de genéticas no frontend, projetos com fases, e PWA.

## Requested Changes (Diff)

### Add
- Nova página `/equipamentos` com recomendações de equipamentos de cultivo indoor cannabis
- Dados estáticos com 7 categorias: Iluminação, Ventilação/Exaustão, Tenda de Cultivo, Substrato, Nutrição, Medidores (pH/EC), Timers
- Cada categoria tem 3 níveis: Bom (custo-benefício), Melhor (melhor desempenho), Premium (profissional)
- Link para a nova página no Header/Footer

### Modify
- Header: adicionar link "Equipamentos"

### Remove
- Nada

## Implementation Plan
1. Criar `src/frontend/src/data/equipmentData.ts` com dados estáticos de equipamentos por categoria e tier
2. Criar `src/frontend/src/pages/EquipmentPage.tsx` com layout de cards por categoria e badge de tier
3. Adicionar rota `/equipamentos` no App.tsx
4. Adicionar link no Header
