# ✈️ Simulador de Voo

Simulador de voo 3D estilo arcade que roda direto no navegador (celular ou computador). Voe pelos anéis dourados sem bater no chão, em um mapa infinito com 10 fases de cenários diferentes.

## Recursos

- 10 fases: Ravina, Ilhas tropicais, Deserto, Montanhas nevadas, Vulcão, Cidade, Ártico, Selva, Marte e Tempestade
- Mapa infinito: o terreno é gerado enquanto você voa
- Câmera externa e câmera de cabine, com horizonte artificial
- Menu com **Continuar partida** e **Nova partida** (o progresso fica salvo no navegador)
- Controles de toque (manche e potência) e de teclado
- Os anéis diminuem a cada fase

## Controles

| Ação | Celular | Teclado |
|---|---|---|
| Subir, descer e inclinar | Manche (esquerda) | Setas ou WASD |
| Potência | Barra (direita) | Shift aumenta, Ctrl diminui |
| Trocar câmera | Botão 📷 | Tecla C |

Com velocidade baixa o avião estola e o nariz cai, então mantenha potência.

## Como rodar

Não precisa instalar nada. Abra o `index.html` no navegador.

Se preferir um servidor local:

```bash
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Publicar no GitHub Pages

1. Envie os 4 arquivos (`index.html`, `style.css`, `game.js` e `README.md`) para a raiz de um repositório no GitHub. Eles precisam ficar todos juntos, no mesmo lugar.
2. Vá em **Settings → Pages**.
3. Em **Source**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.
4. Salve. O jogo fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Estrutura

```
index.html      página principal
style.css      estilos e interface
game.js        lógica do jogo, fases e controles
```

## Tecnologias

- [Three.js](https://threejs.org/) r128, carregado pelo CDN cdnjs
- HTML, CSS e JavaScript puro, sem etapa de build

## Criar ou editar fases

As fases ficam na lista `LVS` em `game.js`. Cada fase tem um nome, as cores do céu, uma função `H(x, z)` que define a altura do terreno e uma função `col(h)` que define a cor por altura.
