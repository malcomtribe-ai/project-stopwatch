<img src="https://github.com/malcomtribe-ai/project-stopwatch/blob/main/assets/stopwatch.PNG?raw=true" alt="cronometro" width="800px" />
<p>🔗DEPLOY:</p>
<p>https://malcomtribe-ai.github.io/project-stopwatch/</p>

<h1>⏱️ Precision Stopwatch & Lap Timer</h1>
<p>Um cronômetro de alta precisão desenvolvido com JavaScript puro (Vanilla JS), focado em lógica de tempo, manipulação dinâmica do DOM e design responsivo.</p>

<h2>🎯 Objetivo</h2>
<p>O projeto foi criado para consolidar conhecimentos em gerenciamento de estado e UX/UI responsiva. O desafio principal foi garantir que o tempo exibido fosse preciso, independentemente de pequenos atrasos no ciclo de renderização do navegador.</p>
<h2>🚀 Funcionalidades</h2>
<p>Precisão de Milissegundos: Exibição em formato 00:00.00.</p>
<p>Sistema de Voltas (Laps): Registro de voltas com cálculo de intervalo entre elas.</p>
<p>Lista Dinâmica: As novas voltas são inseridas no topo da lista (prepend) para melhor visibilidade.</p>
<p>Design Responsivo: Adaptado para dispositivos móveis com controles otimizados para toque.</p>
<p>Scroll Personalizado: Interface limpa com barra de rolagem estilizada para a lista de tempos.</p>
<h2>🛠️ Tecnologias Utilizadas</h2>
<h3>HTML5: Estrutura semântica.</h3>
<h3>CSS3:</h3>
<p>Layout Flexbox.</p>
<p>Media Queries para Mobile-First.</p>
<p>Pseudo-classes (:hover, :active) para feedback visual.</p>
<p>Posicionamento sticky para manter o display sempre visível.</p>
<h3>JavaScript (ES6+):</h3>
<p>setInterval e Date.now() para sincronização de tempo.</p>
<p>Manipulação de Strings com padStart para formatação.</p>
<p>Event Listeners para controle de fluxo.</p>
<h2>🧠 O que eu aprendi</h2>
<h3>Neste projeto, aprofundei meus conhecimentos em:</h3>
<p>Diferença entre tempo de execução e tempo real: Usei o objeto Date para garantir que o cronômetro não "atrasasse" caso o navegador ficasse sobrecarregado.</p>
<p>Manipulação de Arrays e DOM: Lógica para calcular a diferença entre a volta atual e a anterior.</p>
<p>Escalabilidade de Layout: Como lidar com listas que crescem infinitamente usando max-height e overflow.</p>

