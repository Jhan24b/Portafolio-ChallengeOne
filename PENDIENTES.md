# Lo que falta antes de publicar

Las líneas indicadas corresponden a `lib/content.ts` tal como viene en este zip. Si editas el archivo se moverán: usa entonces el buscador con el texto entre comillas.

## 1. Bloquean la publicación

`pnpm build` no termina hasta resolver estos tres puntos.

- [ ] **Cifra de la migración a PySpark** (línea 200, «−60 %»). Es inventada.
  - Si tienes el dato real, cambia `sample(` por `real(` y escribe la cifra en los dos idiomas.
  - Si no puedes demostrarlo, deja la línea así: `metrics: [],`
- [ ] **Almacén de datos en Azure** (línea 205). Viene de los textos del sitio anterior.
  - Si es real y está bien contado, borra la línea `unconfirmed: true,`
  - Si no, borra el caso completo, desde la llave que lo abre hasta la que lo cierra.
- [ ] **Eventos en tiempo real en AWS** (línea 226). Igual que el anterior.

Al resolver los tres, desaparecen el aviso amarillo y la orden que impide a Google mostrar la página.

## 2. Confirmar o completar

Esto no bloquea la compilación, así que depende de ti revisarlo.

- [ ] **Certificación de Databricks** (línea 78, `url`). Hoy lleva a tu LinkedIn. Pega el enlace individual que la verifica: `url: "https://...",`. Confirma también el nombre, el año y que siga vigente.
- [ ] **Modelo de clientes** (líneas 283 y 284, «+34 %» y «+27 %»). Precisa qué se midió, contra qué periodo, si el aumento se debe al modelo y si puedes publicarlo. La segunda cifra dice «fidelización»; corrígela si lo que se midió fue satisfacción.
- [ ] **Herramientas del modelo de clientes** (línea 281). Está vacío. Ejemplo: `tools: ["Python", "PySpark"],`
- [ ] **Años de experiencia** (líneas 86 a 88). Software +5, datos +4 e IA +1. Deben coincidir con las fechas de tu LinkedIn. IA pasa a «+2 años» cuando cumplas el segundo.
- [ ] **Nivel en IA** (línea 156). Dice «Nivel junior».
- [ ] **Diagramas** (`lib/diagrams.ts`). Los de migración, modelo de clientes, Azure y AWS se dibujaron a partir de descripciones generales. Ajústalos a cómo funcionan de verdad.
- [ ] **Habilidades** (desde la línea 364). Revisa qué usas en el trabajo, qué en proyectos propios y qué sigues aprendiendo.
- [ ] **Textos en primera persona.** La portada (línea 94), las frases que unen los perfiles (línea 322) y el eslogan (línea 329) hablan en tu nombre.
- [ ] **Proyectos personales** (líneas 245 y 288). Datos abiertos y asistente de documentos aparecen «en desarrollo». Si tienen código público, añade `repo: "https://..."` a cada caso.

## 3. Permisos y confidencialidad

- [ ] **Telecomunicaciones** (líneas 160 y 378). No se nombra a la empresa, pero los 15 TB diarios junto con MediationZone y UEPE podrían dar pistas. Revisa tu contrato.
- [ ] **Sector financiero** (línea 149). Confirma que las migraciones y mejoras de procesos corresponden a tu trabajo actual y que puedes mencionarlas.
- [ ] **Trabajo freelance** (líneas 131 y 132). Revisa si tu contrato actual tiene exclusividad o exige autorización para trabajos externos.
- [ ] **Imagen de tu firma.** El proyecto anterior incluía `public/firma.png`. Todo lo que está en `public/` se puede descargar, así que no viene en este zip. Conviene retirarla también del sitio y del repositorio actuales.

## 4. Mejoras opcionales

- [ ] **Foto** (`public/profile.png`). La actual mide 456 píxeles de ancho; mejor una de 1000 o más. Si cambia el tamaño, actualiza `width` y `height` en `app/[lang]/page.tsx`.
- [ ] **Contacto** (línea 68). Hoy es solo LinkedIn. El correo estaba desactivado en el código anterior y no se publicó.
- [ ] **Proyectos que quedaron fuera.** Pipeline de Big Data, Neural Compass, Deep Space Vision y AstraPredict estaban solo en la versión en español. Puedes sumarlos si son reales.
- [ ] **Dominio.** Si dejas jhandev.vercel.app por uno propio, cámbialo en `app/[lang]/layout.tsx`, línea 29.
