# Landing del bróker | Ouhnou REI

Proyecto en **Next.js 16 (App Router) + React + TypeScript**, preparado para desplegar en **Vercel**. Sin backend, sin base de datos y sin dominio propio por ahora.

## Contenido

- `/`: landing inmobiliaria responsive y catálogo de propiedades. Sin API, muestra un catálogo vacío, sin publicar estadísticas comerciales.
- `/privacidad`: aviso informativo de la demostración. Antes de captar prospectos se debe completar el aviso legal definitivo.
- `lib/data.ts`: adaptador exclusivamente para datos públicos autorizados; ante fallo de API, muestra un catálogo vacío.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Deploy en Vercel (sin dominio)

1. Crear repositorio GitHub e incorporar la carpeta completa de este proyecto (sin `node_modules` ni `.next`).
2. En Vercel: **Add New → Project → Import Git Repository**.
3. Framework autodetectado: **Next.js**. Root Directory: raíz del proyecto.
4. No se requieren variables de entorno. Pulsar **Deploy**.
5. Vercel entrega una dirección temporal `https://nombre-del-proyecto.vercel.app`; no hace falta conectar el dominio comprado.

Si se desea cambiar el nombre visible: establecer `NEXT_PUBLIC_BROKER_NAME` (por defecto `Adrián Martínez`) y `NEXT_PUBLIC_BROKER_CITY` (por defecto `Querétaro`) en Vercel → Settings → Environment Variables y redeploy.

## Privacidad y seguridad

- No se instalan analíticas, publicidad, píxeles ni cookies propias de tracking.
- Formularios deshabilitados: la página **no recibe prospectos ni guarda información**. El botón únicamente informa que es una demo.
- No se incrustan fuentes, mapas, vídeos ni imágenes de terceros; arte visual original en HTML/CSS.
- Cabeceras de protección, CSP básica y `robots: noindex` para la vista preliminar.
- Se incluye un aviso de privacidad **de demostración**, no una certificación legal de cumplimiento de RGPD/GDPR o ley mexicana.
- El proveedor de hosting puede procesar datos técnicos de conexión; revisar configuración de alojamiento, contratos de tratamiento y transferencias antes de producción.
- Antes del lanzamiento comercial: confirmar identidad del bróker, canales reales, permisos para marcas de desarrolladores, inventario, precios y condiciones; publicar aviso legal definitivo conforme a las jurisdicciones aplicables.
- No introducir API token administrativo en variables `NEXT_PUBLIC_*`. No existe ruta `/admin` en esta entrega. Los indicadores, los prospectos y el pipeline comercial se reservan para un sistema privado con autenticación, autorización por roles y controles del servidor.

## Integración futura

`REI_API_BASE_URL=https://api.example.com/` y, si corresponde, `REI_API_TOKEN` **solo del servidor**. `lib/data.ts` intenta obtener `GET public/summary` y valida tipos básicos; ante ausencia o error vuelve a valores vacíos/0. El contrato se puede adaptar a la futura API real. No se incluye ruta de administración ni dashboard en el despliegue público.

## Verificación

```bash
npm run lint
npm run build
```

## Nota de identidad

El proyecto utiliza **Adrián Martínez**, nombre confirmado para este bróker y consistente con la documentación histórica de Ouhnou REI. Los testimonios, años de experiencia, certificaciones y cifras de venta no se inventan.

## Inteligencia de negocio: fuera del sitio público

La inteligencia de negocio es **privada**: leads, calificación, citas, tasas de conversión, atribución, costos, comisiones y resultados comerciales no deben quedar disponibles en la landing ni en endpoints públicos.

Cuando se integre Ouhnou REI, establecer una **aplicación o área privada separada** (ejemplo: `studio`), con autenticación real, autorización server-side por organización/rol, aislamiento de datos, logs de acceso y API privada. Ocultar enlaces, agregar `noindex`, o mostrar `0` **no constituye control de acceso**. Hasta entonces, no distribuir el módulo de BI ni sus endpoints.

La landing puede mostrar únicamente inmuebles expresamente autorizados para publicación, sin cifras de negocio agregadas. Nunca conectar `public/summary` a información comercial confidencial.

## Actualización desde el MVP anterior

Si el repositorio venía de una versión con panel de demostración, **elimina la carpeta `app/admin/` del repositorio y confirma su borrado en Git**. Copiar los archivos del ZIP sobre el repositorio no elimina archivos antiguos. Como protección adicional, `npm run build` ejecuta `prebuild` y elimina esa ruta residual antes de compilar. El sitio público no incluye dashboard ni endpoints de inteligencia de negocio.

```bash
git rm -r app/admin
git add .
git commit -m "Remove legacy admin dashboard from public broker site"
git push
```

Si Git indica que la carpeta ya no existe, no necesitas ejecutar `git rm`.
