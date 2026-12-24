<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Especializaciones · Explora y elige</title>
<link rel="stylesheet" href="styles.css">

</head>
<body>
<header>
  <div class="badge"></div>
  <h1>Explora tu especialización</h1>
  <p>Haz clic en cada materia y descubre cuál especialización te motiva más.</p>
</header>
<nav aria-label="Secciones">
  <button class="active" data-page="software">Desarrollo de Software</button>
  <button data-page="finance">Gestión Financiera</button>
  <button data-page="science">Ciencias</button>
  <button data-page="survey">Encuesta</button>
</nav>

<div class="progress-strip" id="progressStrip">
  <div class="progress-item"><span class="pi-label">Materias</span><strong id="progSubjects">0</strong></div>
  <div class="progress-item"><span class="pi-label">Juegos</span><strong id="progGames">0</strong>/3</div>
  <div class="progress-item"><span class="pi-label">Intereses</span><strong id="progInterests">0</strong></div>
  <div class="progress-item wide">
    <span class="pi-label">Progreso total</span>
    <div class="progress-track"><div class="progress-fill" id="progFill"></div></div>
  </div>
</div>

<main>

<!-- ================= SOFTWARE ================= -->
<section class="page software active" id="software">
  <div class="hero">
    <div class="emoji">💻</div>
    <h2>Desarrollo de Software</h2>
    <p>Es el área que enseña a diseñar, crear y mantener programas, aplicaciones y páginas web. Combina lógica, creatividad y tecnología para resolver problemas del mundo real.</p>
  </div>

  <div class="panel">
    <h3>Materias de esta especialización</h3>
    <p class="panel-hint">Haz clic en una materia para ver su concepto completo.</p>
    <div class="explored">
      <span>Exploradas: <strong id="softwareCount">0</strong> / 20</span>
      <div class="explored-bar"><div class="explored-fill" id="softwareFill"></div></div>
    </div>
    <div class="subjects" id="softwareSubjects">
      <div class="subject" data-id="prog"><div class="subject-header"><div class="subject-icon">1</div><div class="subject-title">Programación estructurada</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Es la base de la programación. Enseña a resolver problemas con secuencias, decisiones y ciclos. El estudiante aprende a pensar de forma ordenada y a escribir instrucciones que la computadora ejecute sin errores.</p></div></div>
      <div class="subject" data-id="desktop"><div class="subject-header"><div class="subject-icon">2</div><div class="subject-title">Aplicaciones de escritorio</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Se centra en programas que se instalan en una computadora local. El estudiante aprende a diseñar ventanas, menús y formularios, y a gestionar archivos y datos del usuario.</p></div></div>
      <div class="subject" data-id="db"><div class="subject-header"><div class="subject-icon">3</div><div class="subject-title">Base de datos</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Permite guardar, organizar y consultar información de forma estructurada y segura. El estudiante entiende tablas, relaciones y consultas para evitar datos duplicados o inconsistentes.</p></div></div>
      <div class="subject" data-id="tic"><div class="subject-header"><div class="subject-icon">4</div><div class="subject-title">Fundamentos de las TIC</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Introduce cómo se generan, almacenan, procesan y transmiten los datos. El estudiante conoce redes, internet, hardware y el impacto de la tecnología en la sociedad.</p></div></div>
      <div class="subject" data-id="pc"><div class="subject-header"><div class="subject-icon">5</div><div class="subject-title">Pensamiento computacional</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Desarrolla la habilidad de descomponer problemas, identificar patrones y diseñar algoritmos. Es una forma de pensar útil en cualquier disciplina, no solo en programación.</p></div></div>
      <div class="subject" data-id="mod"><div class="subject-header"><div class="subject-icon">6</div><div class="subject-title">Módulo práctico experimental</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Espacio para aplicar lo aprendido con proyectos reales o simulados. Integra conocimientos, corrige errores y presenta soluciones funcionales.</p></div></div>
      <div class="subject" data-id="eng"><div class="subject-header"><div class="subject-icon">7</div><div class="subject-title">Inglés</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Desarrolla la comprensión y expresión en inglés, idioma clave en documentación técnica y empresas de tecnología. Mejora el acceso a recursos y oportunidades laborales.</p></div></div>
      <div class="subject" data-id="math"><div class="subject-header"><div class="subject-icon">8</div><div class="subject-title">Matemática</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Fortalece el razonamiento lógico y el manejo de números y variables que aparecen en algoritmos y análisis de datos.</p></div></div>
      <div class="subject" data-id="bio"><div class="subject-header"><div class="subject-icon">9</div><div class="subject-title">Biología</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estudia los seres vivos y su relación con el entorno. Aporta visión científica útil también en proyectos tecnológicos interdisciplinarios.</p></div></div>
      <div class="subject" data-id="chem"><div class="subject-header"><div class="subject-icon">10</div><div class="subject-title">Química</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Analiza la materia y sus transformaciones. Desarrolla pensamiento experimental y capacidad de interpretar datos.</p></div></div>
      <div class="subject" data-id="phys"><div class="subject-header"><div class="subject-icon">11</div><div class="subject-title">Física</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Explica movimiento, fuerzas, energía y electricidad. Ayuda a comprender el funcionamiento de dispositivos tecnológicos.</p></div></div>
      <div class="subject" data-id="hist"><div class="subject-header"><div class="subject-icon">12</div><div class="subject-title">Historia</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estudia hechos del pasado para comprender la sociedad actual. Desarrolla análisis de causas y consecuencias.</p></div></div>
      <div class="subject" data-id="phil"><div class="subject-header"><div class="subject-icon">13</div><div class="subject-title">Filosofía</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Promueve la reflexión ética sobre el conocimiento y la tecnología: privacidad, inteligencia artificial y responsabilidad del desarrollador.</p></div></div>
      <div class="subject" data-id="lang"><div class="subject-header"><div class="subject-icon">14</div><div class="subject-title">Lengua y Literatura</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Desarrolla lectura, escritura y expresión. Esencial para documentar código, redactar informes y comunicar ideas con claridad.</p></div></div>
      <div class="subject" data-id="pe"><div class="subject-header"><div class="subject-icon">15</div><div class="subject-title">Educación Física</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Promueve actividad física, salud y trabajo en equipo. Ayuda a reducir el estrés de las largas horas frente a la pantalla.</p></div></div>
      <div class="subject" data-id="ent"><div class="subject-header"><div class="subject-icon">16</div><div class="subject-title">Emprendimiento</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Desarrolla la capacidad de identificar oportunidades y transformar ideas en proyectos viables. Combina creatividad con planificación.</p></div></div>
      <div class="subject" data-id="ethics"><div class="subject-header"><div class="subject-icon">17</div><div class="subject-title">Ética, Legislación y Ciudadanía Digital</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Aborda el uso responsable de la tecnología, privacidad, propiedad intelectual y normas digitales. Forma desarrolladores éticos.</p></div></div>
      <div class="subject" data-id="cit"><div class="subject-header"><div class="subject-icon">18</div><div class="subject-title">Educación para la Ciudadanía</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estudia derechos, deberes y participación responsable. Vincula el conocimiento técnico con el compromiso social.</p></div></div>
      <div class="subject" data-id="civic"><div class="subject-header"><div class="subject-icon">19</div><div class="subject-title">Cívica y Acompañamiento Integral en el Aula</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Fortalece la convivencia, los valores y el desarrollo personal. Crea un ambiente de respeto y colaboración.</p></div></div>
      <div class="subject" data-id="eca"><div class="subject-header"><div class="subject-icon">20</div><div class="subject-title">E.C.A. (Educación Cultural y Artística)</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estimula la creatividad y la expresión artística. En software aporta sensibilidad estética y diseño de interfaces atractivas.</p></div></div>
    </div>
  </div>


  
  
  <div class="panel careers">
    <h3>¿Hacia dónde puedes llegar?</h3>
    <p class="panel-hint">Carreras universitarias y caminos de negocio relacionados con esta especialización.</p>
    <div class="careers-grid">
      <div class="career-col">
        <h4>Carreras universitarias</h4>
        <ul>
          <li>Ingeniería en Sistemas / Informática</li>
          <li>Ingeniería de Software</li>
          <li>Ciencias de la Computación</li>
          <li>Ingeniería en Tecnologías de la Información</li>
          <li>Desarrollo de Aplicaciones Web y Móviles</li>
          <li>Diseño UX/UI y Experiencia de Usuario</li>
          <li>Ciberseguridad</li>
        </ul>
      </div>
      <div class="career-col">
        <h4>Carreras y negocios futuros</h4>
        <ul>
          <li>Desarrollador freelance o en empresa</li>
          <li>Crear una startup de apps o software</li>
          <li>Consultoría tecnológica</li>
          <li>Producto digital (Product Manager)</li>
          <li>Agencia de desarrollo web</li>
          <li>Especialista en inteligencia artificial</li>
          <li>Emprender con soluciones digitales para negocios locales</li>
        </ul>
      </div>
    </div>
  </div>

  <!-- Mini juego Software -->
  <div class="panel">
    <h3>Mini juego: Ordena el algoritmo</h3>
    <p class="panel-hint">Haz clic en los pasos en el orden correcto para mostrar un saludo en pantalla. Piensa como programador.</p>
    <div class="game-box">
      <div class="game-score">
        <span>Pasos correctos: <strong id="algoScore">0</strong> / 4</span>
        <span id="algoStatus" class="small">Haz clic en el primer paso</span>
      </div>
      <div class="order-list" id="algoList"></div>
      <button class="action" onclick="resetAlgoGame()">Reiniciar juego</button>
      <div class="feedback" id="algoGameFeedback"></div>
    </div>
  </div>

  <div class="panel activity">
    <h3>Actividad: piensa como programador</h3>
    <p class="prompt">¿Qué instrucción usarías para mostrar un saludo en una aplicación?</p>
    <div class="quiz-options">
      <label><input type="radio" name="codeQ" value="wrong"> Borrar todos los archivos</label>
      <label><input type="radio" name="codeQ" value="right"> Mostrar el texto «¡Hola!»</label>
      <label><input type="radio" name="codeQ" value="wrong2"> Apagar la computadora</label>
    </div>
    <button class="action" onclick="checkCode()">Comprobar respuesta</button>
    <div class="feedback" id="codeFeedback"></div>
  </div>
</section>

<!-- ================= FINANCE ================= -->
<section class="page finance" id="finance">
  <div class="hero">
    <div class="emoji">📊</div>
    <h2>Gestión Financiera y Contable</h2>
    <p>Es la especialización que prepara para registrar, organizar y analizar los recursos económicos de una persona, negocio o empresa, ayudando a tomar decisiones informadas.</p>
  </div>

  <div class="panel">
    <h3>Materias de esta especialización</h3>
    <p class="panel-hint">Haz clic en una materia para ver su concepto completo.</p>
    <div class="explored">
      <span>Exploradas: <strong id="financeCount">0</strong> / 19</span>
      <div class="explored-bar"><div class="explored-fill" id="financeFill" style="background:#0d9488"></div></div>
    </div>
    <div class="subjects" id="financeSubjects">
      <div class="subject" data-id="fmod"><div class="subject-header"><div class="subject-icon">1</div><div class="subject-title">Módulo práctico experimental</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Permite aplicar conocimientos contables en situaciones reales o simuladas: asientos, presupuestos y estados de resultados.</p></div></div>
      <div class="subject" data-id="htools"><div class="subject-header"><div class="subject-icon">2</div><div class="subject-title">Herramientas informáticas</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Desarrolla el manejo de hojas de cálculo y software contable para organizar información y automatizar cálculos.</p></div></div>
      <div class="subject" data-id="feca"><div class="subject-header"><div class="subject-icon">3</div><div class="subject-title">E.C.A. (Educación Cultural y Artística)</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Fomenta la creatividad y la expresión. Aporta sensibilidad estética al presentar informes y propuestas de negocio.</p></div></div>
      <div class="subject" data-id="flang"><div class="subject-header"><div class="subject-icon">4</div><div class="subject-title">Lengua y Literatura</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Fortalece la comunicación oral y escrita. Clave para redactar informes claros e interpretar documentos legales.</p></div></div>
      <div class="subject" data-id="gcont"><div class="subject-header"><div class="subject-icon">5</div><div class="subject-title">Gestión contable y administración financiera</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Enseña a registrar operaciones económicas y administrar recursos para que la organización sea sostenible.</p></div></div>
      <div class="subject" data-id="gfin"><div class="subject-header"><div class="subject-icon">6</div><div class="subject-title">Gestión y control financiero</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Ayuda a planificar y controlar el uso del dinero. Detecta desviaciones y propone correcciones a tiempo.</p></div></div>
      <div class="subject" data-id="tax"><div class="subject-header"><div class="subject-icon">7</div><div class="subject-title">Legislación tributaria aplicada</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Explica normas e impuestos. El estudiante aprende a calcular obligaciones y cumplir con la ley de forma correcta.</p></div></div>
      <div class="subject" data-id="fcit"><div class="subject-header"><div class="subject-icon">8</div><div class="subject-title">Educación para la Ciudadanía</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estudia derechos, deberes y participación. Vincula el conocimiento financiero con la responsabilidad social.</p></div></div>
      <div class="subject" data-id="engbiz"><div class="subject-header"><div class="subject-icon">9</div><div class="subject-title">Inglés técnico aplicado a los negocios</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Desarrolla vocabulario comercial en inglés: reportes, negociaciones y presentaciones para mercados internacionales.</p></div></div>
      <div class="subject" data-id="fmath"><div class="subject-header"><div class="subject-icon">10</div><div class="subject-title">Matemática</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Desarrolla cálculo, porcentajes e interés. Esencial para resolver problemas financieros con precisión.</p></div></div>
      <div class="subject" data-id="fcivic"><div class="subject-header"><div class="subject-icon">11</div><div class="subject-title">Cívica y Acompañamiento Integral en el Aula</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Promueve convivencia, valores y desarrollo integral. Forma personas responsables y colaborativas.</p></div></div>
      <div class="subject" data-id="feng"><div class="subject-header"><div class="subject-icon">12</div><div class="subject-title">Inglés</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Fortalece la comunicación en inglés en situaciones cotidianas y académicas. Complementa el inglés técnico.</p></div></div>
      <div class="subject" data-id="fphil"><div class="subject-header"><div class="subject-icon">13</div><div class="subject-title">Filosofía</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estimula el pensamiento crítico y la ética. Ayuda a cuestionar decisiones económicas desde la justicia y la transparencia.</p></div></div>
      <div class="subject" data-id="fpe"><div class="subject-header"><div class="subject-icon">14</div><div class="subject-title">Educación Física</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Promueve actividad física y hábitos saludables. Contribuye al bienestar y a gestionar el estrés laboral.</p></div></div>
      <div class="subject" data-id="budget"><div class="subject-header"><div class="subject-icon">15</div><div class="subject-title">Planificación y control presupuestario</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Enseña a elaborar presupuestos realistas y controlar ingresos y gastos para cumplir objetivos económicos.</p></div></div>
      <div class="subject" data-id="fbio"><div class="subject-header"><div class="subject-icon">16</div><div class="subject-title">Biología</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estudia los seres vivos. Aporta base científica y fortalece el método de observación y análisis.</p></div></div>
      <div class="subject" data-id="fent"><div class="subject-header"><div class="subject-icon">17</div><div class="subject-title">Emprendimiento</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Ayuda a desarrollar ideas de negocio y evaluar su viabilidad económica. Combina creatividad con cálculo financiero.</p></div></div>
      <div class="subject" data-id="fphys"><div class="subject-header"><div class="subject-icon">18</div><div class="subject-title">Física</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estudia materia y energía. Desarrolla razonamiento cuantitativo útil en el análisis de costos.</p></div></div>
      <div class="subject" data-id="fhist"><div class="subject-header"><div class="subject-icon">19</div><div class="subject-title">Historia</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Analiza el pasado y su influencia en la economía. Permite comprender el origen de los sistemas financieros actuales.</p></div></div>
    </div>
  </div>


  
  
  <div class="panel careers">
    <h3>¿Hacia dónde puedes llegar?</h3>
    <p class="panel-hint">Carreras universitarias y caminos de negocio relacionados con esta especialización.</p>
    <div class="careers-grid">
      <div class="career-col">
        <h4>Carreras universitarias</h4>
        <ul>
          <li>Contaduría Pública</li>
          <li>Administración de Empresas</li>
          <li>Finanzas</li>
          <li>Economía</li>
          <li>Auditoría</li>
          <li>Administración Financiera</li>
          <li>Negocios Internacionales</li>
        </ul>
      </div>
      <div class="career-col">
        <h4>Carreras y negocios futuros</h4>
        <ul>
          <li>Contador independiente o en firma</li>
          <li>Asesor financiero personal o empresarial</li>
          <li>Gerente financiero / CFO</li>
          <li>Emprender un negocio propio con control contable sólido</li>
          <li>Fintech (tecnología financiera)</li>
          <li>Consultor tributario</li>
          <li>Analista de inversiones o banca</li>
        </ul>
      </div>
    </div>
  </div>

  <!-- Mini juego Finance -->
  <div class="panel">
    <h3>Mini juego: Administra tu presupuesto</h3>
    <p class="panel-hint">Tienes <strong>$100</strong> para la semana. Distribuye el dinero sin pasarte. Intenta ahorrar al menos $15.</p>
    <div class="game-box">
      <div class="budget-grid">
        <div class="budget-item">
          <label>Comida ($)</label>
          <input type="number" id="bFood" min="0" value="0" oninput="updateBudget()">
        </div>
        <div class="budget-item">
          <label>Transporte ($)</label>
          <input type="number" id="bTransport" min="0" value="0" oninput="updateBudget()">
        </div>
        <div class="budget-item">
          <label>Ocio ($)</label>
          <input type="number" id="bFun" min="0" value="0" oninput="updateBudget()">
        </div>
        <div class="budget-item">
          <label>Ahorro ($)</label>
          <input type="number" id="bSave" min="0" value="0" oninput="updateBudget()">
        </div>
      </div>
      <div class="budget-total" id="budgetTotal">
        <span>Total gastado + ahorrado</span>
        <strong id="budgetSum">$0 / $100</strong>
      </div>
      <button class="action" onclick="checkBudgetGame()">Comprobar presupuesto</button>
      <button class="action secondary" onclick="resetBudgetGame()">Reiniciar</button>
      <div class="feedback" id="budgetGameFeedback"></div>
    </div>
  </div>

  <div class="panel activity">
    <h3>Actividad: calcula el ahorro</h3>
    <p class="prompt">Si ahorras $20 cada semana durante 4 semanas, ¿cuánto dinero tendrás?</p>
    <input id="savingAnswer" type="number" min="0" placeholder="Escribe tu respuesta en dólares">
    <button class="action" onclick="checkSaving()">Comprobar respuesta</button>
    <div class="feedback" id="savingFeedback"></div>
  </div>
</section>

<!-- ================= SCIENCE ================= -->
<section class="page science" id="science">
  <div class="hero">
    <div class="emoji">🔬</div>
    <h2>Ciencias</h2>
    <p>Es el área que estudia la naturaleza y sus fenómenos. Desarrolla la observación, la investigación y el pensamiento crítico para comprender el mundo.</p>
  </div>

  <div class="panel">
    <h3>Materias de esta especialización</h3>
    <p class="panel-hint">Haz clic en una materia para ver su concepto completo.</p>
    <div class="explored">
      <span>Exploradas: <strong id="scienceCount">0</strong> / 14</span>
      <div class="explored-bar"><div class="explored-fill" id="scienceFill" style="background:#d97706"></div></div>
    </div>
    <div class="subjects" id="scienceSubjects">
      <div class="subject" data-id="sread"><div class="subject-header"><div class="subject-icon">1</div><div class="subject-title">Lectura crítica</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Desarrolla la capacidad de comprender y evaluar textos e ideas. Fundamental para analizar artículos científicos.</p></div></div>
      <div class="subject" data-id="slang"><div class="subject-header"><div class="subject-icon">2</div><div class="subject-title">Lengua y Literatura</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Fortalece la comunicación. Permite redactar informes científicos claros y presentar resultados.</p></div></div>
      <div class="subject" data-id="scivic"><div class="subject-header"><div class="subject-icon">3</div><div class="subject-title">Cívica y Acompañamiento Integral en el Aula</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Promueve convivencia y valores. Contribuye a formar científicos responsables y comprometidos.</p></div></div>
      <div class="subject" data-id="sent"><div class="subject-header"><div class="subject-icon">4</div><div class="subject-title">Emprendimiento</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Ayuda a transformar ideas científicas en proyectos productivos o soluciones innovadoras.</p></div></div>
      <div class="subject" data-id="sinv"><div class="subject-header"><div class="subject-icon">5</div><div class="subject-title">Investigación científica</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Enseña a formular preguntas, diseñar experimentos y sacar conclusiones basadas en evidencia. Es el corazón del método científico.</p></div></div>
      <div class="subject" data-id="smath"><div class="subject-header"><div class="subject-icon">6</div><div class="subject-title">Matemática</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Desarrolla razonamiento lógico. En ciencias es la herramienta para medir, modelar y analizar resultados.</p></div></div>
      <div class="subject" data-id="smaths"><div class="subject-header"><div class="subject-icon">7</div><div class="subject-title">Matemática superior</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Profundiza en funciones, álgebra y estadística para modelar problemas científicos complejos.</p></div></div>
      <div class="subject" data-id="shist"><div class="subject-header"><div class="subject-icon">8</div><div class="subject-title">Historia</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Analiza el pasado y el contexto en el que surgieron los grandes descubrimientos científicos.</p></div></div>
      <div class="subject" data-id="sphys"><div class="subject-header"><div class="subject-icon">9</div><div class="subject-title">Física</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estudia materia, energía, movimiento y fuerzas. Explica cómo funciona el universo a escala cotidiana.</p></div></div>
      <div class="subject" data-id="schem"><div class="subject-header"><div class="subject-icon">10</div><div class="subject-title">Química</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estudia la composición y las transformaciones de la materia. Base de la farmacología, la industria y el medio ambiente.</p></div></div>
      <div class="subject" data-id="spe"><div class="subject-header"><div class="subject-icon">11</div><div class="subject-title">Educación Física</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Promueve actividad física y hábitos saludables. Complementa la formación científica con el cuidado del cuerpo.</p></div></div>
      <div class="subject" data-id="schems"><div class="subject-header"><div class="subject-icon">12</div><div class="subject-title">Química superior</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Profundiza en reacciones, estructuras moleculares y aplicaciones industriales y ambientales.</p></div></div>
      <div class="subject" data-id="sbio"><div class="subject-header"><div class="subject-icon">13</div><div class="subject-title">Biología</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Estudia los seres vivos, su evolución y relación con el ambiente. Base de la salud, la ecología y la biotecnología.</p></div></div>
      <div class="subject" data-id="seng"><div class="subject-header"><div class="subject-icon">14</div><div class="subject-title">Inglés</div><svg class="subject-chevron" viewBox="0 0 20 20" fill="currentColor"><path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"/></svg></div><div class="subject-body"><span class="concept-label">Concepto</span><p>Fortalece la comunicación en inglés. Esencial porque gran parte de la literatura científica se publica en este idioma.</p></div></div>
    </div>
  </div>


  
  
  <div class="panel careers">
    <h3>¿Hacia dónde puedes llegar?</h3>
    <p class="panel-hint">Carreras universitarias y caminos de negocio relacionados con esta especialización.</p>
    <div class="careers-grid">
      <div class="career-col">
        <h4>Carreras universitarias</h4>
        <ul>
          <li>Biología / Biotecnología</li>
          <li>Química / Química Industrial</li>
          <li>Física</li>
          <li>Medicina y ciencias de la salud</li>
          <li>Ingeniería Ambiental</li>
          <li>Ingeniería Biomédica</li>
          <li>Investigación científica (posgrados)</li>
        </ul>
      </div>
      <div class="career-col">
        <h4>Carreras y negocios futuros</h4>
        <ul>
          <li>Investigador en laboratorio o universidad</li>
          <li>Consultoría ambiental o de calidad</li>
          <li>Startup de biotecnología o salud</li>
          <li>Educación científica y divulgación</li>
          <li>Industria farmacéutica o alimentaria</li>
          <li>Laboratorio de análisis clínico o industrial</li>
          <li>Proyectos de innovación y desarrollo (I+D)</li>
        </ul>
      </div>
    </div>
  </div>

  <!-- Mini juego Science -->
  <div class="panel">
    <h3>Mini juego: Empareja la ciencia</h3>
    <p class="panel-hint">Haz clic en una ciencia y luego en lo que estudia. Encuentra las 4 parejas correctas.</p>
    <div class="game-box">
      <div class="game-score">
        <span>Parejas: <strong id="matchScore">0</strong> / 4</span>
        <span id="matchStatus" class="small">Elige una tarjeta</span>
      </div>
      <div class="match-grid" id="matchGrid"></div>
      <button class="action" onclick="resetMatchGame()">Reiniciar juego</button>
      <div class="feedback" id="matchGameFeedback"></div>
    </div>
  </div>

  <div class="panel activity">
    <h3>Actividad: identifica la ciencia</h3>
    <p class="prompt">¿Qué materia estudia los seres vivos?</p>
    <div class="quiz-options">
      <label><input type="radio" name="sciQ" value="wrong"> Física</label>
      <label><input type="radio" name="sciQ" value="right"> Biología</label>
      <label><input type="radio" name="sciQ" value="wrong2"> Química</label>
    </div>
    <button class="action" onclick="checkScience()">Comprobar respuesta</button>
    <div class="feedback" id="scienceFeedback"></div>
  </div>
</section>

<!-- ================= SURVEY ================= -->
<section class="page" id="survey">
  <div class="hero">
    <div class="emoji">🗳️</div>
    <h2>Encuesta estudiantil</h2>
    <p>Vota por la especialización que más te gusta y observa los porcentajes de preferencia.</p>
  </div>

  <div class="panel" id="orientPanel">
    <h3>Test rápido: ¿qué especialización te queda?</h3>
    <p class="panel-hint">Responde 4 preguntas y te sugerimos un camino. No hay respuestas correctas o incorrectas.</p>
    <div id="orientQuiz">
      <div class="orient-q" data-q="0">
        <p class="prompt">1. ¿Qué te divierte más?</p>
        <div class="quiz-options orient-opts">
          <label><input type="radio" name="oq0" value="software"> Crear cosas con la computadora</label>
          <label><input type="radio" name="oq0" value="finance"> Organizar dinero y planes</label>
          <label><input type="radio" name="oq0" value="science"> Experimentar y descubrir cómo funciona el mundo</label>
        </div>
      </div>
      <div class="orient-q" data-q="1" hidden>
        <p class="prompt">2. En un proyecto en equipo, prefieres...</p>
        <div class="quiz-options orient-opts">
          <label><input type="radio" name="oq1" value="software"> Resolver el problema técnico</label>
          <label><input type="radio" name="oq1" value="finance"> Controlar tiempos, costos y resultados</label>
          <label><input type="radio" name="oq1" value="science"> Investigar hasta entender bien el tema</label>
        </div>
      </div>
      <div class="orient-q" data-q="2" hidden>
        <p class="prompt">3. ¿Qué materia disfrutas más (o te gustaría disfrutar)?</p>
        <div class="quiz-options orient-opts">
          <label><input type="radio" name="oq2" value="software"> Programación o lógica</label>
          <label><input type="radio" name="oq2" value="finance"> Matemática aplicada a dinero</label>
          <label><input type="radio" name="oq2" value="science"> Biología, química o física</label>
        </div>
      </div>
      <div class="orient-q" data-q="3" hidden>
        <p class="prompt">4. En 10 años te imaginas...</p>
        <div class="quiz-options orient-opts">
          <label><input type="radio" name="oq3" value="software"> Lanzando una app o trabajando en tecnología</label>
          <label><input type="radio" name="oq3" value="finance"> Dirigiendo un negocio o asesorando finanzas</label>
          <label><input type="radio" name="oq3" value="science"> En un laboratorio, hospital o proyecto de investigación</label>
        </div>
      </div>
      <div class="orient-nav">
        <button type="button" class="action secondary" id="orientPrev" hidden>Anterior</button>
        <button type="button" class="action" id="orientNext">Siguiente</button>
      </div>
      <div class="feedback" id="orientFeedback"></div>
    </div>
    <div id="orientResult" hidden>
      <div class="orient-result-card">
        <div class="orient-emoji" id="orientEmoji">💻</div>
        <h4 id="orientTitle">Desarrollo de Software</h4>
        <p id="orientText" class="small"></p>
        <button type="button" class="action" id="orientGo">Ver esa especialización</button>
        <button type="button" class="action secondary" id="orientRetry">Repetir test</button>
      </div>
    </div>
  </div>

  <div class="panel">
    <h3>¿Cuál especialización te gusta más?</h3>
    <form id="voteForm">
      <div class="survey-options">
        <label><input type="radio" name="specialty" value="software" required> Desarrollo de Software</label>
        <label><input type="radio" name="specialty" value="finance"> Gestión Financiera y Contable</label>
        <label><input type="radio" name="specialty" value="science"> Ciencias</label>
      </div>
      <button class="action" type="submit">Guardar mi voto</button>
      <button type="button" class="btn-secondary" onclick="removeVote()">Cambiar mi voto</button>
      <div class="feedback" id="voteFeedback" aria-live="polite"></div>
    </form>
    <p class="small" style="margin-top:14px">Los votos se guardan en este navegador.</p>
  </div>
  <div class="panel">
    <h3>Resultados de la encuesta</h3>
    <p class="small" id="total">0 votos registrados</p>
    <div class="barrow">
      <div class="barlabel"><strong>Desarrollo de Software</strong><strong id="softwarePct">0%</strong></div>
      <div class="track"><div class="fill" id="softwareBar"></div></div>
      <p class="small" id="softwareCountVote">0 personas</p>
    </div>
    <div class="barrow">
      <div class="barlabel"><strong>Gestión Financiera y Contable</strong><strong id="financePct">0%</strong></div>
      <div class="track"><div class="fill" id="financeBar"></div></div>
      <p class="small" id="financeCountVote">0 personas</p>
    </div>
    <div class="barrow">
      <div class="barlabel"><strong>Ciencias</strong><strong id="sciencePct">0%</strong></div>
      <div class="track"><div class="fill" id="scienceBar"></div></div>
      <p class="small" id="scienceCountVote">0 personas</p>
    </div>
    <h4 class="diff-title">Diferencia entre especializaciones</h4>
    <div id="voteDiff" class="vote-diff"></div>
    <p class="small" style="margin-top:12px">Los votos se acumulan. Cada persona puede votar una vez (y cambiar su voto) desde este dispositivo. Para sumar votos de muchos equipos, activa la base remota en <code>script.js</code>.</p>
  </div>
</section>
</main>
<footer>Explora tus opciones y descubre tus intereses</footer>

<script src="script.js"></script>

</body>
</html>
